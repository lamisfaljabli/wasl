// Demo mode: a tiny in-browser stand-in for the Wasl back-end (Flask + MySQL).
//
// It is used ONLY when the app is built with VITE_DEMO=true (the GitHub Pages demo).
// It makes no network calls. Every name, account, hospital and request below is made up,
// and everything is stored in this browser's localStorage only.
// It mirrors the real API in back-end/app.py (same routes, same Arabic messages, same rules),
// but it is not the real back-end: there is no security, no e-mail and no shared data.

const STORE_KEY = 'wasl_demo_db_v1';
const DEMO_PASSWORD = 'demo123';

const COMPATIBLE = {
  '+O': ['+O', '+A', '+B', '+AB'],
  '-O': ['+O', '-O', '+A', '-A', '+B', '-B', '+AB', '-AB'],
  '+A': ['+A', '+AB'],
  '-A': ['+A', '-A', '+AB', '-AB'],
  '+B': ['+B', '+AB'],
  '-B': ['+B', '-B', '+AB', '-AB'],
  '+AB': ['+AB'],
  '-AB': ['+AB', '-AB'],
};

// Not real security: only enough to tell a right demo password from a wrong one.
function hashPw(s) {
  let h = 5381;
  for (const c of String(s)) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
  return String(h);
}

const iso = (ms) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, 'Z');
const ago = (minutes) => iso(Date.now() - minutes * 60000);
const dayOffset = (days) => new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);

function seed() {
  const pw = hashPw(DEMO_PASSWORD);
  const patient = 'مريض تجريبي';
  return {
    seq: { user: 100, hospital: 100, request: 100, donation: 100, notif: 1000 },
    hospitals: [
      { id: 1, name: 'مستشفى الأمل (تجريبي)', city: 'الرياض', region: 'الرياض' },
      { id: 2, name: 'مستشفى النور (تجريبي)', city: 'جدة', region: 'جدة' },
      { id: 3, name: 'مستشفى الشفاء (تجريبي)', city: 'الدمام', region: 'الدمام' },
    ],
    users: [
      { id: 1, name: 'المشرف (تجريبي)', email: 'admin@demo.com', role: 'admin', account_status: 'approved', points: 0, created_at: ago(60 * 24 * 40), pw },
      { id: 2, name: 'مستشفى الأمل (تجريبي)', email: 'hospital@demo.com', role: 'hospital', city: 'الرياض', region: 'الرياض', hospital_id: 1, account_status: 'approved', points: 0, created_at: ago(60 * 24 * 39), pw },
      { id: 3, name: 'متبرع تجريبي', email: 'donor@demo.com', role: 'donor', blood_type: '+O', city: 'الرياض', region: 'الرياض', account_status: 'approved', points: 40, created_at: ago(60 * 24 * 30), pw },
      { id: 4, name: 'قريب مريض تجريبي', email: 'patient@demo.com', role: 'patient', city: 'الرياض', region: 'الرياض', account_status: 'approved', points: 0, created_at: ago(60 * 24 * 25), pw },
      { id: 5, name: 'مستشفى النور (تجريبي)', email: 'hospital2@demo.com', role: 'hospital', city: 'جدة', region: 'جدة', hospital_id: 2, account_status: 'approved', points: 0, created_at: ago(60 * 24 * 20), pw },
      { id: 6, name: 'مستشفى الشفاء (تجريبي)', email: 'pending@demo.com', role: 'hospital', city: 'الدمام', region: 'الدمام', hospital_id: 3, account_status: 'pending', points: 0, created_at: ago(90), pw },
    ],
    requests: [
      { id: 1, user_id: 4, patient_name: patient, hospital_id: 1, blood_type: '+O', bags_needed: 3, bags_received: 1, urgency: 'عاجل', status: 'نشط', created_at: ago(300) },
      { id: 2, user_id: 4, patient_name: patient, hospital_id: 1, blood_type: '+A', bags_needed: 2, bags_received: 0, urgency: 'عادي', status: 'نشط', created_at: ago(200) },
      { id: 3, user_id: 4, patient_name: patient, hospital_id: 1, blood_type: '+B', bags_needed: 1, bags_received: 0, urgency: 'عادي', status: 'بانتظار التأكيد', created_at: ago(20) },
      { id: 4, user_id: 4, patient_name: patient, hospital_id: 2, blood_type: '-O', bags_needed: 2, bags_received: 0, urgency: 'عاجل', status: 'نشط', created_at: ago(500) },
      { id: 5, user_id: 4, patient_name: patient, hospital_id: 1, blood_type: '+O', bags_needed: 1, bags_received: 1, urgency: 'عادي', status: 'مكتمل', created_at: ago(60 * 24 * 20) },
    ],
    donations: [
      { id: 1, request_id: 5, donor_id: 3, appointment_date: dayOffset(-20), appointment_time: '10:00', status: 'مؤكد', created_at: ago(60 * 24 * 21) },
      { id: 2, request_id: 1, donor_id: 3, appointment_date: dayOffset(1), appointment_time: '11:00', status: 'معلق', created_at: ago(120) },
    ],
    notifications: [
      { id: 1, user_id: 3, message: 'تم حجز موعد التبرع — بانتظار تأكيد المستشفى', is_read: false, created_at: ago(120) },
      { id: 2, user_id: 2, message: 'متبرع حجز موعد تبرع — فصيلة +O بانتظار تأكيدكم', is_read: false, created_at: ago(119) },
      { id: 3, user_id: 2, message: 'طلب تبرع جديد — فصيلة +B بانتظار تأكيدكم', is_read: false, created_at: ago(20) },
      { id: 4, user_id: 4, message: 'تم إرسال طلبك للمستشفى — بانتظار تأكيد الحالة (عاجل/عادي وعدد الأكياس)', is_read: true, created_at: ago(20) },
    ],
  };
}

// ── storage ──────────────────────────────────────────────

let mem = null;

function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(mem));
  } catch {
    /* storage may be blocked: the demo then lives in memory for this page only */
  }
}

function load() {
  if (mem) return mem;
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      mem = JSON.parse(raw);
      return mem;
    }
  } catch {
    /* fall through to a fresh seed */
  }
  mem = seed();
  save();
  return mem;
}

export function resetDemoData() {
  mem = seed();
  save();
  try {
    localStorage.removeItem('wasl_token');
    localStorage.removeItem('wasl_user');
  } catch {
    /* ignore */
  }
}

// ── helpers ──────────────────────────────────────────────

const ok = (body, status = 200) => ({ status, body });
const fail = (error, status = 400, extra = {}) => ({ status, body: { error, ...extra } });

function nextId(db, key) {
  db.seq[key] += 1;
  return db.seq[key];
}

function notify(db, userId, message) {
  db.notifications.push({
    id: nextId(db, 'notif'),
    user_id: userId,
    message,
    is_read: false,
    created_at: iso(Date.now()),
  });
}

function userPayload(u) {
  return {
    id: u.id,
    name: u.name,
    role: u.role,
    blood_type: u.blood_type ?? null,
    city: u.city ?? null,
    region: u.region ?? null,
    points: u.points ?? 0,
    account_status: u.account_status || 'approved',
  };
}

function statusBlocked(u) {
  const s = (u && u.account_status) || 'approved';
  if (s === 'pending') return 'حسابك بانتظار الموافقة — ستصلك إشعار عند التفعيل';
  if (s === 'rejected') return 'تم رفض حسابك — تواصل مع الدعم';
  return null;
}

const hospitalById = (db, id) => db.hospitals.find((h) => h.id === Number(id));
const urgencyRank = (r) => (r.urgency === 'عاجل' ? 1 : 0);
const byCreatedDesc = (a, b) => (a.created_at < b.created_at ? 1 : a.created_at > b.created_at ? -1 : 0);

function withHospital(db, r) {
  const h = hospitalById(db, r.hospital_id) || {};
  return { ...r, hospital_name: h.name, city: h.city };
}

function approvedHospitalUsers(db, hospitalId) {
  return db.users.filter(
    (u) => u.role === 'hospital' && u.account_status === 'approved' && u.hospital_id === Number(hospitalId),
  );
}

// ── routes (mirror of back-end/app.py) ───────────────────

const routes = [];
const route = (method, pattern, handler, auth = false) =>
  routes.push({ method, re: new RegExp(`^${pattern}$`), handler, auth });

route('POST', '/register', ({ db, body }) => {
  const d = body || {};
  for (const f of ['name', 'email', 'password', 'role']) {
    if (!d[f]) return fail(`حقل مطلوب: ${f}`);
  }
  if (d.role === 'admin') return fail('لا يمكن التسجيل كمشرف', 403);
  const email = String(d.email).trim().toLowerCase();
  if (db.users.some((u) => u.email.toLowerCase() === email)) return fail('البريد مستخدم مسبقاً', 409);

  let hospitalId = null;
  if (d.role === 'hospital') {
    hospitalId = nextId(db, 'hospital');
    db.hospitals.push({ id: hospitalId, name: d.name, city: d.city || null, region: d.region || null });
  }
  const status = d.role === 'hospital' ? 'pending' : 'approved';
  const user = {
    id: nextId(db, 'user'),
    name: d.name,
    email: d.email.trim(),
    role: d.role,
    blood_type: d.blood_type || null,
    city: d.city || null,
    region: d.region || null,
    hospital_id: hospitalId,
    account_status: status,
    points: 0,
    created_at: iso(Date.now()),
    pw: hashPw(d.password),
  };
  db.users.push(user);
  if (status === 'pending') {
    return ok({ message: 'تم التسجيل — حساب المستشفى بانتظار الموافقة', account_status: status }, 201);
  }
  return ok({ token: `demo.${user.id}`, user: userPayload(user) }, 201);
});

route('POST', '/login', ({ db, body }) => {
  const d = body || {};
  const email = String(d.email || '').trim().toLowerCase();
  const user = db.users.find((u) => u.email.toLowerCase() === email);
  if (!user || user.pw !== hashPw(d.password || '')) return fail('بيانات غير صحيحة', 401);
  const blocked = statusBlocked(user);
  if (blocked) return fail(blocked, 403, { account_status: user.account_status });
  return ok({ token: `demo.${user.id}`, user: userPayload(user) });
});

route('GET', '/profile', ({ db, me }) => {
  const donations = db.donations.filter((d) => d.donor_id === me.id && d.status === 'مؤكد').length;
  return ok({
    id: me.id,
    name: me.name,
    email: me.email,
    role: me.role,
    blood_type: me.blood_type ?? null,
    city: me.city ?? null,
    points: me.points ?? 0,
    account_status: me.account_status,
    donations,
  });
}, true);

route('GET', '/stats', ({ db }) =>
  ok({
    donors: db.users.filter((u) => u.role === 'donor').length,
    donations: db.donations.length,
    hospitals: db.hospitals.length,
  }));

route('GET', '/hospitals', ({ db, q }) => {
  const city = q.get('city');
  const region = q.get('region');
  let rows = db.hospitals;
  if (city) rows = rows.filter((h) => h.city === city);
  else if (region) rows = rows.filter((h) => h.region === region);
  return ok(rows);
});

route('GET', '/hospitals/approved', ({ db, q }) => {
  const city = q.get('city');
  const rows = db.users
    .filter((u) => u.role === 'hospital' && u.account_status === 'approved' && hospitalById(db, u.hospital_id))
    .filter((u) => !city || u.city === city)
    .map((u) => {
      const h = hospitalById(db, u.hospital_id);
      return { id: h.id, name: u.name, city: h.city || u.city, region: h.region || u.region };
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'ar'));
  return ok(rows);
});

route('GET', '/requests', ({ db, q }) => {
  const bloodType = q.get('blood_type');
  const search = q.get('search');
  const city = q.get('city');
  let rows = db.requests.filter((r) => r.status === 'نشط').map((r) => withHospital(db, r));
  if (bloodType && bloodType !== 'الكل') rows = rows.filter((r) => r.blood_type === bloodType);
  if (search) rows = rows.filter((r) => (r.hospital_name || '').includes(search) || (r.city || '').includes(search));
  if (city) rows = rows.filter((r) => r.city === city);
  rows.sort((a, b) => urgencyRank(b) - urgencyRank(a) || byCreatedDesc(a, b));
  // Like the real API: the patient name is never shown to donors.
  return ok(rows.map(({ patient_name, ...rest }) => rest));
});

route('GET', '/my/requests', ({ db, me }) => {
  const rows = db.requests
    .filter((r) => r.user_id === me.id && r.status !== 'ملغي')
    .map((r) => withHospital(db, r))
    .sort(byCreatedDesc);
  return ok(rows);
}, true);

route('POST', '/requests', ({ db, me, body }) => {
  const d = body || {};
  for (const f of ['patient_name', 'hospital_id', 'blood_type']) {
    if (!d[f]) return fail(`حقل مطلوب: ${f}`);
  }
  const hospitalId = Number(d.hospital_id);
  const hospitalUsers = approvedHospitalUsers(db, hospitalId);
  if (!hospitalUsers.length || !hospitalById(db, hospitalId)) {
    return fail('المستشفى غير متاح — اختر مستشفى معتمد من القائمة');
  }
  const req = {
    id: nextId(db, 'request'),
    user_id: me.id,
    patient_name: d.patient_name,
    hospital_id: hospitalId,
    blood_type: d.blood_type,
    bags_needed: 1,
    bags_received: 0,
    urgency: 'عادي',
    status: 'بانتظار التأكيد',
    created_at: iso(Date.now()),
  };
  db.requests.push(req);
  notify(db, me.id, 'تم إرسال طلبك للمستشفى — بانتظار تأكيد الحالة (عاجل/عادي وعدد الأكياس)');
  for (const h of hospitalUsers) notify(db, h.id, `طلب تبرع جديد — فصيلة ${d.blood_type} بانتظار تأكيدكم`);
  return ok({ message: 'تم إنشاء الطلب، بانتظار تأكيد المستشفى', id: req.id }, 201);
}, true);

const hospitalScope = (me) => (me.role === 'hospital' && me.hospital_id ? me.hospital_id : null);
const denied = () => fail('غير مصرح', 403);

route('GET', '/hospital/requests', ({ db, me }) => {
  const hid = hospitalScope(me);
  if (!hid) return denied();
  const rows = db.requests
    .filter((r) => r.hospital_id === hid && r.status !== 'ملغي')
    .map((r) => ({ ...withHospital(db, r), requester_name: (db.users.find((u) => u.id === r.user_id) || {}).name }))
    .sort(
      (a, b) =>
        (a.status === 'بانتظار التأكيد' ? 0 : 1) - (b.status === 'بانتظار التأكيد' ? 0 : 1) ||
        urgencyRank(b) - urgencyRank(a) ||
        byCreatedDesc(a, b),
    );
  return ok(rows);
}, true);

route('GET', '/hospital/appointments', ({ db, me }) => {
  const hid = hospitalScope(me);
  if (!hid) return denied();
  const rows = db.donations
    .filter((d) => d.status === 'معلق')
    .map((d) => ({ d, req: db.requests.find((r) => r.id === d.request_id) }))
    .filter(({ req }) => req && req.hospital_id === hid)
    .map(({ d, req }) => {
      const donor = db.users.find((u) => u.id === d.donor_id) || {};
      const h = hospitalById(db, req.hospital_id) || {};
      return {
        id: d.id,
        appointment_date: d.appointment_date,
        appointment_time: d.appointment_time,
        status: d.status,
        donor_name: donor.name,
        blood_type: donor.blood_type,
        patient_name: req.patient_name,
        request_blood_type: req.blood_type,
        request_id: req.id,
        hospital_name: h.name,
        city: h.city,
      };
    })
    .sort(
      (a, b) =>
        String(a.appointment_date).localeCompare(String(b.appointment_date)) ||
        String(a.appointment_time).localeCompare(String(b.appointment_time)),
    );
  return ok(rows);
}, true);

route('POST', '/donations/(\\d+)/confirm', ({ db, me, params }) => {
  const hid = hospitalScope(me);
  if (!hid) return denied();
  const donation = db.donations.find((d) => d.id === Number(params[0]) && d.status === 'معلق');
  const req = donation && db.requests.find((r) => r.id === donation.request_id);
  if (!donation || !req || req.hospital_id !== hid) return fail('الحجز غير موجود أو تم تأكيده', 404);

  donation.status = 'مؤكد';
  req.bags_received += 1;
  if (req.bags_received >= req.bags_needed) {
    req.status = 'مكتمل';
    notify(db, req.user_id, 'اكتملت أكياس الدم المطلوبة لطلبك');
  }
  notify(db, donation.donor_id, 'تم التبرع — شكراً لك على إنقاذ حياة');
  return ok({ message: 'تم التبرع' });
}, true);

route('POST', '/requests/(\\d+)/confirm', ({ db, me, body, params }) => {
  const hid = hospitalScope(me);
  if (!hid) return denied();
  const d = body || {};
  const urgency = d.urgency === 'عاجل' ? 'عاجل' : 'عادي';
  const bags = Math.max(1, Math.min(10, Number(d.bags_needed) || 1));
  const req = db.requests.find((r) => r.id === Number(params[0]) && r.status === 'بانتظار التأكيد');
  if (!req || req.hospital_id !== hid) return fail('الطلب غير موجود أو تم تأكيده مسبقاً', 404);

  req.status = 'نشط';
  req.urgency = urgency;
  req.bags_needed = bags;
  req.bags_received = 0;
  notify(db, req.user_id, `تم تأكيد طلبك كحالة ${urgency === 'عاجل' ? 'عاجلة' : 'عادية'} — بانتظار المتبرعين`);
  if (urgency === 'عاجل') {
    const hospital = hospitalById(db, req.hospital_id) || {};
    for (const donor of db.users) {
      if (donor.role !== 'donor' || donor.account_status !== 'approved') continue;
      if (donor.city !== hospital.city) continue;
      if (!(COMPATIBLE[donor.blood_type] || []).includes(req.blood_type)) continue;
      notify(db, donor.id, `حالة عاجلة — فصيلة ${req.blood_type} في ${hospital.name}`);
    }
  }
  return ok({ message: 'تم تأكيد الحالة' });
}, true);

route('POST', '/requests/(\\d+)/close', ({ db, me, params }) => {
  const hid = hospitalScope(me);
  if (!hid) return denied();
  const req = db.requests.find((r) => r.id === Number(params[0]) && r.status !== 'ملغي');
  if (!req || req.hospital_id !== hid) return fail('الحالة غير موجودة أو أُغلقت مسبقاً', 404);
  if (req.status === 'بانتظار التأكيد') return fail('أكّد الحالة أولاً قبل الإغلاق');

  const patientName = (req.patient_name || 'المريض').trim();
  const closeMsg = `تم إغلاق حالة ${patientName}`;
  const pending = db.donations.filter((d) => d.request_id === req.id && d.status === 'معلق');
  req.status = 'ملغي';
  for (const d of pending) {
    d.status = 'ملغي';
    notify(db, d.donor_id, `${closeMsg} — لم يعد الطلب متاحاً للتبرع`);
  }
  notify(db, req.user_id, closeMsg);
  return ok({ message: closeMsg });
}, true);

route('POST', '/requests/(\\d+)/donate', ({ db, me, body, params }) => {
  const d = body || {};
  const blocked = statusBlocked(me);
  if (blocked) return fail(blocked, 403);
  const req = db.requests.find((r) => r.id === Number(params[0]) && r.status === 'نشط');
  if (!req) return fail('الطلب غير متاح');

  const donorBlood = me.blood_type || null;
  if (!(COMPATIBLE[donorBlood] || []).includes(req.blood_type)) {
    return fail(`فصيلة دمك (${donorBlood}) غير متوافقة مع فصيلة الطلب (${req.blood_type})`);
  }
  if (db.donations.some((x) => x.request_id === req.id && x.donor_id === me.id)) {
    return fail('يمكنك التبرع مرة واحدة فقط لكل طلب — لقد حجزت لهذا الطلب مسبقاً');
  }

  db.donations.push({
    id: nextId(db, 'donation'),
    request_id: req.id,
    donor_id: me.id,
    appointment_date: d.date || null,
    appointment_time: d.time || null,
    status: 'معلق',
    created_at: iso(Date.now()),
  });
  me.points = (me.points || 0) + 20;
  notify(db, req.user_id, `${me.name} حجز موعد تبرع لطلبك — بانتظار تأكيد المستشفى`);
  for (const h of approvedHospitalUsers(db, req.hospital_id)) {
    notify(db, h.id, `متبرع حجز موعد تبرع — فصيلة ${req.blood_type} بانتظار تأكيدكم`);
  }
  notify(db, me.id, 'تم حجز موعد التبرع — بانتظار تأكيد المستشفى');
  return ok({ message: 'تم حجز موعد التبرع — +20 نقطة' });
}, true);

route('GET', '/donations/history', ({ db, me }) => {
  const rows = db.donations
    .filter((d) => d.donor_id === me.id)
    .map((d) => {
      const req = db.requests.find((r) => r.id === d.request_id) || {};
      const h = hospitalById(db, req.hospital_id) || {};
      return {
        id: d.id,
        appointment_date: d.appointment_date,
        appointment_time: d.appointment_time,
        status: d.status,
        created_at: d.created_at,
        blood_type: req.blood_type,
        hospital_name: h.name,
        city: h.city,
      };
    })
    .sort(byCreatedDesc);
  return ok(rows);
}, true);

route('GET', '/notifications', ({ db, me }) =>
  ok(db.notifications.filter((n) => n.user_id === me.id).sort(byCreatedDesc).slice(0, 20)), true);

route('POST', '/notifications/read', ({ db, me }) => {
  for (const n of db.notifications) if (n.user_id === me.id) n.is_read = true;
  return ok({ message: 'تم' });
}, true);

const adminOnly = (me) => (me.role === 'admin' ? null : fail('غير مصرح — للمشرف فقط', 403));

route('GET', '/users/pending', ({ db, me }) => {
  const no = adminOnly(me);
  if (no) return no;
  const rows = db.users
    .filter((u) => u.role === 'hospital' && u.account_status === 'pending')
    .map((u) => ({ id: u.id, name: u.name, email: u.email, city: u.city, created_at: u.created_at }))
    .sort(byCreatedDesc);
  return ok(rows);
}, true);

route('POST', '/users/(\\d+)/approve', ({ db, me, params }) => {
  const no = adminOnly(me);
  if (no) return no;
  const target = db.users.find((u) => u.id === Number(params[0]) && u.role === 'hospital');
  if (!target) return fail('المستخدم غير موجود', 404);
  target.account_status = 'approved';
  notify(db, target.id, 'تم اعتماد حسابك — يمكنك تسجيل الدخول الآن');
  return ok({ message: 'تم التاكيد' });
}, true);

route('POST', '/users/(\\d+)/reject', ({ db, me, params }) => {
  const no = adminOnly(me);
  if (no) return no;
  const target = db.users.find((u) => u.id === Number(params[0]) && u.role === 'hospital');
  if (!target) return fail('المستخدم غير موجود', 404);
  target.account_status = 'rejected';
  notify(db, target.id, 'تم رفض طلب تسجيل المستشفى — تواصل مع الدعم');
  return ok({ message: 'تم الإلغاء' });
}, true);

// ── dispatcher (exported for tests) ──────────────────────

export function handle(method, path, query, body, authHeader) {
  const db = load();
  const m = /^Bearer demo\.(\d+)$/.exec(authHeader || '');
  const me = m ? db.users.find((u) => u.id === Number(m[1])) : null;

  for (const r of routes) {
    if (r.method !== method) continue;
    const match = r.re.exec(path);
    if (!match) continue;
    if (r.auth && !me) return { status: 401, body: { error: 'يلزم تسجيل الدخول' } };
    const result = r.handler({ db, me, q: query, body, params: match.slice(1) });
    save();
    return result;
  }
  return { status: 404, body: { error: 'غير موجود' } };
}

// ── install: fetch interception + notice banner ──────────

function mountBanner() {
  if (typeof document === 'undefined') return;
  const bar = document.createElement('div');
  bar.setAttribute('dir', 'rtl');
  bar.setAttribute('role', 'note');
  bar.style.cssText =
    'background:#fff3cd;color:#5c4400;font:600 13px/1.6 Cairo,system-ui,sans-serif;padding:8px 12px;text-align:center;border-bottom:1px solid #e6cf85;';

  const text = document.createElement('span');
  text.textContent =
    'نسخة عرض ببيانات تجريبية: لا يوجد خادم ولا قاعدة بيانات حقيقية، وكل الأسماء والطلبات مكتوبة للتجربة وتُحفظ في متصفحك فقط. ';
  bar.appendChild(text);

  const details = document.createElement('details');
  details.style.cssText = 'display:inline-block;text-align:right;margin-inline-start:6px;';
  const summary = document.createElement('summary');
  summary.textContent = 'حسابات التجربة';
  summary.style.cssText = 'cursor:pointer;text-decoration:underline;';
  details.appendChild(summary);

  const list = document.createElement('div');
  list.style.cssText = 'font-weight:400;margin-top:6px;direction:ltr;text-align:left;';
  [
    ['متبرع / donor', 'donor@demo.com'],
    ['قريب المريض / patient', 'patient@demo.com'],
    ['مستشفى / hospital', 'hospital@demo.com'],
    ['المشرف / admin', 'admin@demo.com'],
  ].forEach(([label, email]) => {
    const row = document.createElement('div');
    row.textContent = `${label}: ${email}`;
    list.appendChild(row);
  });
  const pwRow = document.createElement('div');
  pwRow.textContent = `password (all): ${DEMO_PASSWORD}`;
  pwRow.style.fontWeight = '600';
  list.appendChild(pwRow);

  const reset = document.createElement('button');
  reset.type = 'button';
  reset.textContent = 'إعادة ضبط بيانات التجربة';
  reset.style.cssText = 'margin-top:6px;padding:3px 10px;cursor:pointer;font:inherit;';
  reset.addEventListener('click', () => {
    resetDemoData();
    window.location.reload();
  });
  list.appendChild(reset);
  details.appendChild(list);
  bar.appendChild(details);

  document.body.prepend(bar);
}

export function installDemoApi(apiBase) {
  if (typeof window === 'undefined' || !apiBase) return;
  const base = apiBase.replace(/\/+$/, '');
  const realFetch = window.fetch.bind(window);

  window.fetch = async (input, init = {}) => {
    const url = typeof input === 'string' ? input : input.url;
    if (!url.startsWith(base)) return realFetch(input, init);

    const parsed = new URL(url);
    const basePath = new URL(base).pathname.replace(/\/+$/, '');
    const path = parsed.pathname.slice(basePath.length) || '/';
    const method = (init.method || (typeof input !== 'string' && input.method) || 'GET').toUpperCase();
    let body = null;
    if (init.body) {
      try {
        body = JSON.parse(init.body);
      } catch {
        body = null;
      }
    }
    const auth = new Headers(init.headers || {}).get('Authorization');

    await new Promise((resolve) => setTimeout(resolve, 120));
    const { status, body: out } = handle(method, path, parsed.searchParams, body, auth);
    return new Response(JSON.stringify(out), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountBanner);
  else mountBanner();
}
