# Goal Tracker - سیستم مدیریت اهداف و بهره‌وری شخصی

**Goal Tracker** یک اپلیکیشن وب **Full-Stack** است که به کاربران کمک می‌کند اهداف شخصی و تسک‌های روزانه خود را مدیریت کنند و پیشرفت خود را به صورت **نموداری و درصدی** مشاهده کنند.  
این پروژه با **Node.js**, **Express**, **PostgreSQL** و **vanilla JS / Bootstrap** توسعه یافته است و برای جشنواره‌های علمی و رقابت‌های برنامه‌نویسی مناسب است.

---

## 🎯 ویژگی‌ها

### 1. احراز هویت
- ثبت‌نام و ورود کاربران با **JWT**  
- ذخیره امن پسوردها با **bcrypt**

### 2. مدیریت Goals و Tasks
- ایجاد، ویرایش و حذف Goals  
- ایجاد، تیک زدن و حذف Taskهای هر Goal  
- محاسبه **درصد پیشرفت هر Goal** به صورت خودکار

### 3. الگوریتم Streak (فعالیت متوالی)
- سیستم Streak برای تشویق کاربر به فعالیت روزانه  
- افزایش Streak اگر کاربر هر روز حداقل یک Task را کامل کند  
- نمایش Streak در داشبورد

### 4. داشبورد حرفه‌ای
- نمایش Goals به صورت کارت با Progress Bar  
- **نمودار حلقه‌ای (Doughnut Chart)** برای نشان دادن درصد پیشرفت Goals  
- نمایش تعداد روزهای پشت سر هم فعالیت (Streak)

### 5. Frontend ساده و قابل استفاده
- طراحی با **Bootstrap 5**  
- رابط کاربری تمیز و ریسپانسیو  
- عملیات CRUD و مشاهده نمودار بدون رفرش صفحه

---

## 🛠 تکنولوژی‌ها

- **Backend:** Node.js, Express  
- **Database:** PostgreSQL, Sequelize ORM  
- **Frontend:** HTML, CSS, JS, Bootstrap, Chart.js  
- **Authentication:** JWT, bcrypt  

---

## ⚡ نصب و راه‌اندازی

1. **کلون کردن پروژه**

```bash
git clone <repository-url>
cd goal-tracker
```

---

# نصب پکیج ها
```bash
npm install
```

---
# dotenv
```js
PORT=3000
DB_HOST=localhost
DB_USER=postgres
DB_PASS=yourpassword
DB_NAME=goaltracker
JWT_SECRET=yourjwtsecret
```
