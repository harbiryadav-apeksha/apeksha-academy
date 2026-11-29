# 🏫 Apeksha Academy - Play School & Class 1st to 12th Coaching Website

Ek modern, responsive, aur colorful web application jo special taur par **Apeksha Academy (Play School + 1st to 12th Coaching)** ke liye banayi gayi hai.

Teacher bina kisi coding ke poori website ka color, logo, notice text, banners aur courses live update kar sakti hain!

---

## 🌟 Main Features

### 1. 🎨 1-Click Color & Theme Customizer
- **5 Instant Color Themes:**
  1. 🌟 **Playful Sunshine** (Royal Blue + Golden Yellow) — Ideal for Kids + Academy
  2. 🎓 **Royal Scholar** (Navy Blue + Amber) — Classic prestigious look
  3. 🌿 **Emerald Growth** (Fresh Green + Warm Gold) — Fresh & educational
  4. 🌸 **Candy Fun** (Purple + Coral) — Vibrant & kid-friendly
  5. 🌊 **Oceanic Tech** (Ocean Blue + Orange) — Modern STEAM look
- **Custom Color Picker:** Agar koi custom color pasand ho, toh color picker se button aur highlight colors change ho jaate hain.

### 2. 🏷️ Dynamic Logo & Text Management
- Teacher apne phone ya computer se direct **Logo image upload** kar sakti hain (header aur footer mein turant live update ho jata hai).
- School Name, Taglines, Notice Marquee text, Phone, WhatsApp number, aur Address ko 1 minute mein edit kiya ja sakta hai.

### 3. 🧸 Dual-Wing Structure (Play School + Academy)
- **🧸 Play School Wing (Age 2 to 5.5 Years):** Playgroup, Nursery, LKG, UKG, Daycare & Activities.
- **🎓 Academy Wing (Class 1st to 12th):** Primary (1-5), Middle (6-8), 9th & 10th Boards Special, 11th & 12th Science & Commerce.
- Dono wings ke liye alag filter tabs aur cards.

### 4. 🖼️ Banners & Slider Manager
- Teacher naye promotional banners add kar sakti hain (Title, photo upload, call-to-action button, active/inactive toggle).

### 5. 📚 Courses & Batches Manager
- Play School ke programs aur Academy ke naye batches add/edit/delete karne ki poori suvidha.

### 6. 👩‍🏫 Director & Teachers Section
- Website par "Our Team" section: Director ka bada card (photo + message) aur sabhi teachers ke cards (photo, designation, qualification, experience, parichay).
- Admin Panel → **Director & Teachers** se profile add / edit / hide / delete karein aur photo upload karein.
- Pehli baar 4 sample profile ("Director Name", "Teacher Name") dikhte hain. Inhe asli details se badal dein.

### 7. 📩 Parent Admission Leads & WhatsApp Integration
- Parents ke enquiry form bharte hi teacher ke admin panel mein live data save ho jata hai.
- Har lead ke aage direct **"Chat on WhatsApp"** aur **"Direct Call"** ka button diya gaya hai.

---

## 🚀 How to Run Locally

Project directory:
```bash
cd C:\Users\Krishna\.gemini\antigravity\scratch\apeksha-academy
```

Start the development server:
```bash
npm run dev
```

Browser mein open karein: `http://localhost:3000` (ya terminal par dikhaya gaya port).

Production build banake check karna:
```bash
npm run build
npm run preview
```
Phir `http://localhost:4173` kholein. `dist/index.html` ko double-click karke kholne par page khaali dikhega, kyunki browser `file://` par is build ki scripts load nahi karta. Live website ke liye `dist` folder Vercel par deploy hota hai.

---

## 🔐 Teacher Admin Access
- Top right ya announcement bar par **"Teacher Login"** par click karein.
- Login **Firebase Authentication (Email/Password)** se hota hai. Koi password code mein nahi hai.
- Naya admin account: Firebase Console → Authentication → Users → **Add user**.
- Password bhool gaye? Login screen par **"Forgot password?"** dabayein.

## 🛡️ Firebase Security Rules (Zaroori)
Parents ke phone numbers safe rakhne ke liye `firestore.rules` file publish karein:
1. `firestore.rules` mein `admin@apekshaacademy.com` ko apne asli admin email se badlein.
2. Firebase Console → Firestore Database → **Rules** → file ka content paste karke **Publish** karein.
3. Firebase Console → Authentication → Settings mein **user sign-up (account creation) band** rakhein, taaki koi aur account na bana sake.

Rules ke baad:
- Website content (settings, banners, courses, teachers) sab padh sakte hain, sirf admin badal sakta hai.
- Admission enquiries parents sirf bhej sakte hain; padhna / delete sirf admin kar sakta hai.

## 🗂️ Project Structure
- `src/` — React website (Vite + Tailwind), Firebase Firestore se live data.
- `src/components/admin/` — Teacher Admin Panel (sirf admin panel kholne par load hota hai).
- `src/utils/` — Phone / WhatsApp link aur photo compress karne ke helpers.
- `firestore.rules` — Firebase database security rules.
