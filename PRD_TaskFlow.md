# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# TaskFlow — Project & Task Management Platform

**Product Type:** Web-Based Project & Task Management Platform  
**Version:** 1.0  
**Status:** Initial Product Specification

---

# 1. PRODUCT OVERVIEW

## 1.1 Product Description

TaskFlow merupakan platform manajemen proyek dan pekerjaan berbasis web yang dirancang untuk membantu individu maupun tim dalam mengorganisasi, mendistribusikan, memantau, dan menyelesaikan pekerjaan secara terstruktur.

Platform ini menyediakan sistem manajemen pekerjaan terpusat yang memungkinkan pengguna membuat workspace, mengelola anggota tim, membentuk proyek, membuat tugas, menentukan penanggung jawab, menetapkan tenggat waktu, serta memantau perkembangan pekerjaan melalui berbagai tampilan visual.

TaskFlow mengintegrasikan fitur Kanban Board, Task Management, Team Collaboration, Notification System, dan Productivity Dashboard dalam satu platform.

## 1.2 Product Objectives

Tujuan utama pengembangan TaskFlow adalah:

1. Memusatkan seluruh aktivitas manajemen proyek dan pekerjaan dalam satu platform.
2. Mempermudah pembagian pekerjaan berdasarkan anggota dan tanggung jawab masing-masing.
3. Meningkatkan transparansi progres pekerjaan melalui visualisasi status tugas.
4. Mempermudah koordinasi antaranggota melalui komentar, lampiran, dan notifikasi.
5. Membantu project manager mengidentifikasi pekerjaan yang terlambat, mendekati deadline, atau mengalami hambatan.
6. Menyediakan data produktivitas untuk mengevaluasi performa proyek dan anggota tim.
7. Menerapkan pembatasan akses berdasarkan peran pengguna.

## 1.3 Target Users

| User Role | Deskripsi |
|---|---|
| Administrator | Mengelola workspace, anggota, konfigurasi, dan keseluruhan aktivitas platform dalam workspace yang menjadi kewenangannya. |
| Project Manager | Mengelola proyek, membentuk tugas, menetapkan anggota, memantau progres, dan mengevaluasi pekerjaan. |
| Team Member | Melihat pekerjaan yang diberikan, memperbarui status tugas, berkolaborasi, dan menyelesaikan pekerjaan. |

---

# 2. FUNCTIONAL REQUIREMENTS

## 2.1 Authentication & Account Management

Modul ini bertanggung jawab terhadap proses autentikasi, registrasi, dan pengelolaan akun pengguna.

### FR-001: User Registration
- Pengguna dapat membuat akun menggunakan nama lengkap, email, dan password.
- Sistem harus memvalidasi format email.
- Email harus bersifat unik dan tidak boleh digunakan oleh akun lain.
- Password harus memenuhi persyaratan keamanan.
- Sistem menyimpan informasi akun ke database.
- Pengguna dapat melakukan login setelah registrasi berhasil.

### FR-002: User Login
- Pengguna dapat login menggunakan email dan password.
- Sistem melakukan verifikasi kredensial.
- Jika kredensial benar, sistem membuat authenticated session.
- Jika kredensial salah, sistem menampilkan pesan kesalahan.
- Sistem menyediakan mekanisme logout.
- Pengguna yang belum login tidak dapat mengakses halaman internal.

### FR-003: Password Recovery
- Pengguna dapat meminta reset password melalui email.
- Sistem mengirimkan tautan reset password dengan token yang memiliki masa berlaku.
- Pengguna dapat membuat password baru melalui tautan tersebut.
- Token hanya dapat digunakan satu kali.

### FR-004: Profile Management
Pengguna dapat mengelola informasi profil:

- Profile picture.
- Full name.
- Email address.
- Job title.
- Phone number (opsional).
- Password.

Sistem harus memastikan bahwa perubahan email melalui proses verifikasi sebelum digunakan sebagai identitas login baru.

---

## 2.2 Workspace Management

Workspace merupakan ruang kerja utama yang menjadi tempat organisasi proyek, anggota, dan aktivitas pekerjaan.

### FR-005: Create Workspace
- Administrator dapat membuat workspace baru.
- Pengguna memasukkan nama workspace dan deskripsi.
- Sistem secara otomatis menetapkan pembuat workspace sebagai administrator.
- Setiap workspace memiliki identitas unik.
- Pengguna dapat memiliki akses ke beberapa workspace.

### FR-006: Workspace Configuration
Administrator dapat mengubah:
- Workspace name.
- Workspace description.
- Workspace logo.
- Workspace visibility.
- Workspace settings.

### FR-007: Workspace Switching
- Pengguna dapat berpindah di antara workspace yang dimilikinya.
- Sistem hanya menampilkan workspace tempat pengguna menjadi anggota.
- Setiap workspace memiliki data proyek, anggota, dan pengaturan yang terpisah.
- Pergantian workspace harus memperbarui seluruh konteks data yang ditampilkan.

### FR-008: Workspace Deletion
- Administrator dapat menghapus workspace.
- Sistem menampilkan konfirmasi sebelum penghapusan.
- Penghapusan harus mengikuti kebijakan penghapusan data dan relasi proyek.
- Workspace tidak dapat dihapus oleh project manager atau team member.

---

## 2.3 Team Management

Modul ini digunakan untuk mengelola anggota yang terlibat dalam workspace.

### FR-009: Invite Team Members
- Administrator dan project manager dapat mengundang anggota melalui email.
- Pengundang menentukan role anggota.
- Sistem membuat invitation token yang unik.
- Sistem mengirimkan undangan melalui email.
- Undangan memiliki status Pending, Accepted, Expired, atau Revoked.
- Pengguna dapat menerima undangan melalui tautan khusus.
- Invitation token memiliki masa berlaku dan hanya dapat digunakan sesuai status undangan.

### FR-010: Member Management
Administrator dapat:
- Melihat seluruh anggota workspace.
- Melihat informasi profil anggota.
- Mengubah role anggota.
- Menghapus anggota dari workspace.
- Melihat status keanggotaan.

Project manager dapat melihat anggota workspace dan mengelola keterlibatan mereka dalam proyek sesuai kewenangannya.

### FR-011: Team Member Assignment
- Project manager dapat menambahkan anggota workspace ke proyek.
- Satu proyek dapat memiliki beberapa anggota.
- Anggota hanya dapat ditugaskan pada proyek tempat mereka memiliki akses.
- Sistem harus mencegah penugasan kepada pengguna yang bukan anggota proyek.

---

## 2.4 Project Management

Modul ini digunakan untuk membuat dan mengelola proyek dalam workspace.

### FR-012: Create Project
Project manager dan administrator dapat membuat proyek dengan informasi:

- Project name.
- Project description.
- Project cover (opsional).
- Start date.
- Due date.
- Project priority.
- Project status.
- Project members.

Sistem menghasilkan project ID unik.

### FR-013: Project Listing
Sistem menampilkan daftar proyek berdasarkan workspace aktif.

Informasi yang ditampilkan:
- Project name.
- Project manager.
- Number of members.
- Total tasks.
- Completed tasks.
- Project progress.
- Start date.
- Due date.
- Project status.

Pengguna dapat mencari dan memfilter proyek berdasarkan:
- Nama proyek.
- Status.
- Project manager.
- Anggota.
- Deadline.

### FR-014: Project Details
Setiap proyek memiliki halaman detail yang menyediakan:

1. Project Overview.
2. Task List.
3. Kanban Board.
4. Project Members.
5. Project Activity.
6. Project Settings.

### FR-015: Project Status
Sistem menyediakan status proyek:

- Planning.
- Active.
- On Hold.
- Completed.
- Cancelled.

Project manager dapat mengubah status proyek.

Sistem dapat memberikan rekomendasi status Completed apabila seluruh tugas aktif proyek telah diselesaikan, tetapi perubahan status proyek tetap memerlukan tindakan pengguna yang berwenang.

### FR-016: Project Progress Calculation
Progres proyek dihitung berdasarkan perbandingan jumlah tugas yang telah selesai terhadap seluruh tugas aktif.

Formula:

Project Progress = (Completed Tasks / Total Active Tasks) × 100%

Ketentuan:
- Tugas yang diarsipkan tidak dihitung.
- Tugas yang dibatalkan tidak dihitung.
- Subtask tidak dihitung sebagai tugas terpisah dalam progres proyek agar tidak terjadi penghitungan ganda.
- Jika tidak terdapat tugas aktif, progres ditampilkan sebagai 0%.

### FR-017: Edit & Delete Project
- Project manager dapat mengubah informasi proyek.
- Project manager dapat mengarsipkan atau menghapus proyek sesuai kebijakan workspace.
- Administrator memiliki kewenangan pengelolaan seluruh proyek dalam workspace.
- Penghapusan proyek memerlukan konfirmasi.
- Sistem harus mempertahankan konsistensi relasi data.

---

## 2.5 Task Management

Modul ini merupakan fungsi inti TaskFlow untuk mengelola pekerjaan individual dalam setiap proyek.

### FR-018: Create Task
Project manager dan anggota proyek yang memiliki izin membuat tugas dapat membuat task baru.

Informasi tugas meliputi:

- Task title.
- Task description.
- Project.
- Assignee.
- Reporter.
- Start date.
- Due date.
- Priority.
- Status.
- Labels.
- Attachments.

Sistem menghasilkan task ID unik.

### FR-019: Task Assignment
- Satu tugas memiliki satu penanggung jawab utama (assignee).
- Satu tugas dapat memiliki beberapa follower atau watcher.
- Project manager dapat menetapkan atau mengubah assignee.
- Assignee hanya dapat dipilih dari anggota proyek.
- Perubahan assignee menghasilkan aktivitas dan notifikasi.

### FR-020: Task Priority
Sistem menyediakan empat tingkat prioritas:

| Priority | Keterangan |
|---|---|
| Low | Pekerjaan dengan urgensi rendah. |
| Medium | Pekerjaan dengan urgensi normal. |
| High | Pekerjaan dengan urgensi tinggi. |
| Urgent | Pekerjaan yang membutuhkan perhatian segera. |

### FR-021: Task Status
Sistem menyediakan empat status utama:

| Status | Deskripsi |
|---|---|
| To Do | Pekerjaan belum dimulai. |
| In Progress | Pekerjaan sedang dikerjakan. |
| Review | Pekerjaan menunggu pemeriksaan. |
| Completed | Pekerjaan telah selesai. |

Peraturan:
- Assignee dapat memperbarui status tugas.
- Project manager dapat memperbarui seluruh status tugas dalam proyeknya.
- Perubahan status dicatat dalam activity log.
- Status dapat diperbarui melalui Kanban Board maupun halaman detail tugas.

### FR-022: Task Detail
Setiap tugas memiliki halaman detail yang menampilkan:

- Task title dan description.
- Status dan priority.
- Assignee dan reporter.
- Start date dan due date.
- Labels.
- Subtasks.
- Comments.
- Attachments.
- Activity history.
- Watchers.

### FR-023: Edit Task
Pengguna yang memiliki izin dapat:
- Mengubah judul dan deskripsi.
- Mengubah status.
- Mengubah prioritas.
- Mengubah deadline.
- Mengubah assignee.
- Menambahkan atau menghapus labels.
- Menambahkan atau menghapus watchers.

Setiap perubahan penting harus dicatat dalam activity log.

### FR-024: Delete & Archive Task
- Project manager dapat mengarsipkan atau menghapus tugas.
- Assignee tidak dapat menghapus tugas kecuali diberikan izin khusus.
- Penghapusan memerlukan konfirmasi.
- Task yang diarsipkan tidak muncul pada daftar tugas aktif.
- Data yang diarsipkan dapat dipulihkan oleh pengguna berwenang.

### FR-025: Task Search & Filtering
Pengguna dapat mencari tugas berdasarkan judul dan deskripsi.

Filter yang tersedia:
- Status.
- Priority.
- Assignee.
- Due date.
- Project.
- Labels.
- Overdue tasks.
- Completed tasks.

Pengguna dapat menggabungkan beberapa filter sekaligus.

### FR-026: Task Sorting
Sistem menyediakan pengurutan berdasarkan:
- Created date.
- Due date.
- Priority.
- Updated date.
- Task title.

---

## 2.6 Kanban Board

Kanban Board merupakan visualisasi pekerjaan berdasarkan status pengerjaan.

### FR-027: Kanban Visualization
Sistem menampilkan tugas dalam empat kolom:

1. To Do.
2. In Progress.
3. Review.
4. Completed.

Setiap kartu tugas menampilkan:
- Task title.
- Assignee avatar.
- Priority indicator.
- Due date.
- Labels.
- Comment count.
- Attachment count.

### FR-028: Drag and Drop
- Pengguna dapat memindahkan kartu tugas antar kolom menggunakan drag-and-drop.
- Sistem memperbarui status tugas setelah perpindahan berhasil.
- Perubahan harus disimpan ke database.
- Sistem memperbarui tampilan tanpa melakukan reload seluruh halaman.
- Sistem menampilkan feedback jika perubahan gagal disimpan.
- Sistem harus memvalidasi izin pengguna sebelum menyimpan perubahan status.

### FR-029: Kanban Filtering
Pengguna dapat memfilter kartu berdasarkan:
- Assignee.
- Priority.
- Deadline.
- Labels.

### FR-030: Kanban Board Persistence
- Status terbaru harus tetap tersimpan ketika pengguna meninggalkan halaman.
- Ketika halaman dibuka kembali, sistem menampilkan status terakhir dari database.
- Sistem harus mencegah perubahan status yang tidak sah.

---

## 2.7 Subtask Management

### FR-031: Create Subtask
- Pengguna yang memiliki izin dapat membuat subtask pada tugas utama.
- Subtask memiliki judul, deskripsi, assignee, status, dan deadline.
- Satu tugas dapat memiliki beberapa subtask.
- Subtask harus terhubung dengan parent task.

### FR-032: Subtask Progress
- Sistem menampilkan jumlah subtask yang selesai dibandingkan seluruh subtask.
- Contoh: 3/5 subtasks completed.
- Progres subtask ditampilkan pada halaman detail tugas.
- Penyelesaian seluruh subtask tidak otomatis mengubah status parent task.

---

## 2.8 Comments & Collaboration

### FR-033: Task Comments
- Anggota proyek dapat menambahkan komentar pada tugas.
- Komentar menampilkan nama penulis, avatar, dan waktu publikasi.
- Komentar dapat diedit oleh pembuatnya.
- Komentar dapat dihapus oleh pembuatnya atau administrator sesuai kebijakan.
- Sistem mencatat waktu perubahan komentar.

### FR-034: Comment Interaction
- Pengguna dapat membalas komentar.
- Pengguna dapat melakukan mention anggota menggunakan @username.
- Pengguna yang disebutkan menerima notifikasi.
- Sistem menyediakan tampilan riwayat diskusi pada halaman tugas.

### FR-035: Activity Log
Sistem mencatat aktivitas penting seperti:
- Task created.
- Task assigned.
- Status changed.
- Priority changed.
- Deadline updated.
- Comment added.
- Attachment uploaded.
- Task completed.
- Member added to project.

Setiap aktivitas menyimpan:
- User yang melakukan aktivitas.
- Jenis aktivitas.
- Objek yang mengalami perubahan.
- Waktu aktivitas.
- Informasi perubahan apabila tersedia.

---

## 2.9 File & Attachment Management

### FR-036: Upload Attachment
- Pengguna dapat melampirkan file pada tugas.
- Sistem mendukung format PDF, DOCX, XLSX, PNG, JPG, JPEG, dan ZIP.
- Sistem membatasi ukuran file sesuai konfigurasi administrator.
- File disimpan menggunakan file storage.
- Database menyimpan metadata file, bukan isi file secara langsung.

Metadata:
- File name.
- File type.
- File size.
- Uploaded by.
- Upload date.
- Storage path.

### FR-037: Download Attachment
- Anggota proyek yang memiliki akses dapat mengunduh lampiran.
- Sistem memvalidasi hak akses sebelum menyediakan file.
- Pengguna dapat melihat daftar lampiran pada halaman tugas.

### FR-038: Delete Attachment
- Pengunggah atau pengguna berwenang dapat menghapus lampiran.
- Sistem meminta konfirmasi.
- Penghapusan metadata dan file harus dilakukan secara konsisten.

---

## 2.10 Notification System

Modul ini digunakan untuk memberikan informasi mengenai perubahan aktivitas yang relevan kepada pengguna.

### FR-039: In-App Notification
Sistem memberikan notifikasi ketika:
- Pengguna mendapatkan tugas baru.
- Pengguna diubah menjadi assignee.
- Deadline tugas diperbarui.
- Status tugas berubah.
- Pengguna disebutkan dalam komentar.
- Pengguna menerima balasan komentar.
- Pengguna diundang ke workspace atau proyek.
- Deadline tugas mendekati batas waktu.

### FR-040: Notification Center
Pengguna dapat:
- Melihat seluruh notifikasi.
- Melihat notifikasi yang belum dibaca.
- Menandai notifikasi sebagai telah dibaca.
- Menandai seluruh notifikasi sebagai telah dibaca.
- Membuka halaman tugas terkait melalui notifikasi.

### FR-041: Deadline Reminder
Sistem memberikan pengingat deadline:
- 24 jam sebelum deadline.
- Pada hari deadline.
- Setelah deadline terlewati, selama tugas belum Completed.

Sistem tidak boleh mengirimkan pengingat berulang secara tidak terkendali. Setiap pengingat harus memiliki mekanisme pencatatan pengiriman.

### FR-042: Notification Preferences
Pengguna dapat mengatur preferensi notifikasi berdasarkan jenis aktivitas dan kanal notifikasi yang tersedia.

---

## 2.11 Dashboard & Productivity Analytics

Dashboard memberikan gambaran umum mengenai kondisi proyek dan aktivitas pekerjaan.

### FR-043: Personal Dashboard
Dashboard setiap pengguna menampilkan:

- Total assigned tasks.
- To Do tasks.
- In Progress tasks.
- Review tasks.
- Completed tasks.
- Overdue tasks.
- Upcoming deadlines.
- Recent activities.

Data ditampilkan berdasarkan workspace aktif dan proyek yang dapat diakses pengguna.

### FR-044: Project Dashboard
Project manager dapat melihat:

- Total projects.
- Active projects.
- Completed projects.
- On Hold projects.
- Total tasks.
- Completed tasks.
- Overdue tasks.
- Overall project progress.

### FR-045: Productivity Statistics
Sistem menyediakan visualisasi:
- Task completion rate.
- Task distribution by status.
- Task distribution by priority.
- Completed tasks over time.
- Overdue task trends.
- Member task distribution.

### FR-046: Team Performance
Project manager dapat melihat statistik anggota berdasarkan:

- Total assigned tasks.
- Completed tasks.
- In Progress tasks.
- Overdue tasks.
- Completion rate.

Completion rate dihitung menggunakan:

Completed Tasks / Total Assigned Active Tasks × 100%

Perhitungan menggunakan periode dan filter proyek yang sama. Statistik ini merupakan indikator aktivitas pekerjaan, bukan penilaian kualitas atau produktivitas individu secara menyeluruh.

### FR-047: Dashboard Filtering
Pengguna dapat memfilter dashboard berdasarkan:
- Date range.
- Project.
- Team member.
- Task status.

Semua komponen dashboard harus menyesuaikan hasil filter yang dipilih.

---

## 2.12 Role-Based Access Control (RBAC)

Sistem menerapkan Role-Based Access Control untuk memastikan setiap pengguna hanya dapat mengakses fitur sesuai kewenangannya.

### FR-048: Role Definition

**Administrator**
- Mengelola workspace.
- Mengelola anggota.
- Mengundang pengguna.
- Mengatur role.
- Membuat dan mengelola proyek.
- Mengakses seluruh proyek dalam workspace.
- Mengelola konfigurasi workspace.

**Project Manager**
- Melihat workspace yang diikuti.
- Membuat dan mengelola proyek.
- Menambahkan anggota ke proyek.
- Membuat dan mengelola tugas.
- Mengatur assignee.
- Mengubah status dan prioritas.
- Mengelola deadline.
- Melihat dashboard proyek.
- Melihat performa anggota proyek.

**Team Member**
- Melihat proyek yang diikuti.
- Melihat tugas yang dapat diakses.
- Memperbarui status tugas sesuai izin.
- Mengunggah lampiran.
- Membuat komentar.
- Membuat subtask jika diberikan izin.
- Melihat dashboard personal.

### FR-049: Permission Validation
- Setiap request ke backend harus melewati validasi autentikasi.
- Sistem memeriksa role dan permission pengguna.
- Pengguna tidak boleh mengakses data workspace lain tanpa keanggotaan.
- Frontend menyembunyikan menu yang tidak memiliki izin.
- Backend tetap menjadi sumber validasi utama.
- Request yang tidak memiliki izin harus mendapatkan HTTP 403.
- Request tanpa autentikasi harus mendapatkan HTTP 401.

---

# 3. USER WORKFLOW

## 3.1 New User Workflow

1. Pengguna membuka website TaskFlow.
2. Pengguna melakukan registrasi.
3. Sistem menyimpan akun.
4. Pengguna login.
5. Pengguna membuat workspace.
6. Sistem menetapkan pengguna sebagai administrator.
7. Administrator mengundang anggota tim.
8. Anggota menerima undangan melalui email.
9. Anggota bergabung ke workspace.
10. Administrator atau project manager membuat proyek.

## 3.2 Project Creation Workflow

1. Project manager membuka halaman Projects.
2. Memilih Create Project.
3. Mengisi informasi proyek.
4. Menentukan anggota proyek.
5. Menyimpan proyek.
6. Sistem membuat project ID.
7. Proyek muncul dalam daftar proyek.
8. Anggota proyek memperoleh akses sesuai role.

## 3.3 Task Management Workflow

1. Project manager membuka proyek.
2. Membuat tugas baru.
3. Mengisi informasi tugas.
4. Menentukan assignee.
5. Menentukan prioritas dan deadline.
6. Menyimpan tugas.
7. Sistem mengirimkan notifikasi kepada assignee.
8. Assignee mengerjakan tugas.
9. Assignee memperbarui status.
10. Tugas dipindahkan ke Review.
11. Project manager melakukan pemeriksaan.
12. Tugas ditandai Completed.

## 3.4 Collaboration Workflow

1. Anggota membuka detail tugas.
2. Anggota menambahkan komentar.
3. Anggota dapat menyebutkan pengguna lain menggunakan @mention.
4. Pengguna yang disebutkan menerima notifikasi.
5. Anggota dapat mengunggah dokumen pendukung.
6. Semua aktivitas tercatat pada Activity Log.

---

# 4. BUSINESS RULES

Ketentuan bisnis yang harus diterapkan:

1. Setiap workspace memiliki administrator yang bertanggung jawab terhadap pengelolaannya.
2. Pengguna dapat bergabung dengan beberapa workspace.
3. Proyek harus berada di dalam satu workspace.
4. Setiap proyek memiliki minimal satu project manager.
5. Anggota proyek harus berasal dari workspace yang sama.
6. Setiap tugas harus terhubung dengan satu proyek.
7. Setiap tugas hanya memiliki satu assignee utama.
8. Assignee harus menjadi anggota proyek.
9. Deadline tidak boleh lebih awal dari start date apabila keduanya diisi.
10. Tugas Completed tidak boleh otomatis berubah menjadi In Progress tanpa tindakan pengguna.
11. Subtask tidak boleh menjadi parent dari dirinya sendiri atau membentuk siklus hierarki.
12. Notifikasi hanya dikirim kepada pengguna yang relevan dan memiliki akses terhadap objek terkait.
13. Semua validasi permission dilakukan pada backend.
14. Pengguna yang dikeluarkan dari workspace kehilangan akses ke seluruh proyek workspace tersebut.
15. Penghapusan data harus mempertimbangkan relasi antara workspace, proyek, tugas, komentar, dan lampiran.

---

# 5. SYSTEM PAGES & MODULES

Halaman utama yang harus dikembangkan:

| No. | Page | Fungsi |
|---|---|---|
| 1 | Login | Autentikasi pengguna. |
| 2 | Register | Registrasi akun. |
| 3 | Forgot Password | Pemulihan password. |
| 4 | Dashboard | Statistik dan ringkasan pekerjaan. |
| 5 | Workspace | Membuat dan mengelola workspace. |
| 6 | Team Members | Mengelola anggota workspace. |
| 7 | Invitations | Mengelola undangan anggota. |
| 8 | Projects | Daftar dan pencarian proyek. |
| 9 | Project Details | Informasi dan aktivitas proyek. |
| 10 | Kanban Board | Visualisasi pekerjaan berdasarkan status. |
| 11 | Task List | Daftar pekerjaan dalam proyek. |
| 12 | Task Details | Detail, komentar, dan lampiran tugas. |
| 13 | My Tasks | Daftar pekerjaan pribadi. |
| 14 | Notifications | Pusat notifikasi. |
| 15 | Team Performance | Statistik performa anggota. |
| 16 | User Profile | Pengelolaan profil. |
| 17 | Workspace Settings | Pengaturan workspace. |

---

# 6. NON-FUNCTIONAL REQUIREMENTS

Meskipun fokus utama adalah fungsionalitas, beberapa persyaratan teknis berikut harus dipenuhi.

### NFR-001: Security
- Password disimpan menggunakan hashing yang aman.
- Autentikasi menggunakan mekanisme session atau token yang aman.
- Endpoint backend dilindungi middleware authentication dan authorization.
- Input pengguna divalidasi dan disanitasi.
- Sistem melindungi aplikasi dari SQL Injection, XSS, CSRF, dan akses tidak sah.
- File upload harus melalui validasi tipe dan ukuran.

### NFR-002: Performance
- Halaman utama harus dapat dimuat secara responsif.
- API mendukung pagination untuk data berukuran besar.
- Dashboard menggunakan query agregasi yang efisien.
- Perubahan status Kanban tidak membutuhkan reload halaman secara keseluruhan.

### NFR-003: Scalability
- Backend menggunakan arsitektur modular.
- Database mendukung relasi dan indexing.
- Sistem dapat dikembangkan untuk mendukung lebih banyak workspace, proyek, dan pengguna.

### NFR-004: Responsive Design
- Website dapat digunakan melalui desktop, tablet, dan smartphone.
- Kanban Board harus tetap dapat digunakan pada layar kecil.
- Navigasi menyesuaikan ukuran perangkat.

### NFR-005: Data Integrity
- Relasi antarentitas menggunakan foreign key.
- Operasi penting menggunakan database transaction.
- Sistem mencegah duplikasi data yang tidak diperbolehkan.
- Penghapusan data mempertimbangkan integritas relasi.

---

# 7. ACCEPTANCE CRITERIA

Fitur dianggap berhasil apabila memenuhi kondisi berikut.

| Module | Acceptance Criteria |
|---|---|
| Authentication | Pengguna dapat registrasi, login, logout, dan reset password. |
| Workspace | Administrator dapat membuat dan mengelola workspace. |
| Team Management | Pengguna dapat diundang melalui email dan bergabung ke workspace. |
| Project Management | Project manager dapat membuat proyek dan mengelola anggota. |
| Task Management | Pengguna berwenang dapat membuat, mengedit, menetapkan, dan menyelesaikan tugas. |
| Kanban Board | Kartu dapat dipindahkan antarstatus dan perubahan tersimpan ke database. |
| Subtasks | Pengguna dapat membuat subtask dan melihat progres penyelesaiannya. |
| Comments | Anggota dapat berdiskusi pada tugas. |
| Attachments | Pengguna dapat mengunggah, melihat, dan mengunduh dokumen. |
| Notifications | Pengguna menerima notifikasi atas aktivitas yang relevan. |
| Dashboard | Statistik ditampilkan berdasarkan data aktual dari database. |
| Analytics | Project manager dapat melihat statistik proyek dan anggota. |
| RBAC | Pengguna tidak dapat mengakses fitur atau data di luar kewenangannya. |

---

# 8. MVP SCOPE & DEVELOPMENT PRIORITY

Pengembangan TaskFlow sebaiknya dilakukan secara bertahap agar fungsi inti dapat berjalan sebelum menambahkan fitur lanjutan.

### Phase 1 — Core System

Prioritas tertinggi.

- User registration dan login.
- User profile.
- Workspace management.
- Team member management.
- Email invitation.
- Role-based access control.
- Project management.
- Task management.
- Task assignment.
- Task status dan priority.
- Kanban Board.
- Task filtering dan sorting.

**Target:** Pengguna sudah dapat membentuk tim, membuat proyek, mendistribusikan tugas, dan memantau pekerjaan.

### Phase 2 — Collaboration System

- Task comments.
- Comment replies.
- User mentions.
- Subtask management.
- File attachments.
- Activity logs.
- In-app notifications.
- Deadline reminders.

**Target:** Pengguna dapat berkolaborasi dan berkomunikasi dalam setiap pekerjaan.

### Phase 3 — Analytics & Productivity

- Personal dashboard.
- Project dashboard.
- Productivity statistics.
- Team performance.
- Task completion rate.
- Overdue task monitoring.
- Dashboard filtering.

**Target:** Project manager dapat mengevaluasi progres dan aktivitas tim berdasarkan data aktual.

### Phase 4 — Advanced Features

- Advanced notification preferences.
- Project archiving.
- Task archiving.
- Advanced workspace settings.
- Advanced analytics.
- Export project reports.
- Custom task labels.
- Customizable Kanban workflows.

**Target:** Menjadikan TaskFlow sebagai platform manajemen proyek yang lebih fleksibel dan siap dikembangkan untuk kebutuhan organisasi yang lebih kompleks.

---

# 9. TECHNOLOGY STACK

## 9.1 Frontend

| Technology | Responsibility |
|---|---|
| React.js | Component-based user interface. |
| TypeScript | Static typing dan type safety. |
| Tailwind CSS | Styling dan responsive layout. |

## 9.2 Backend

| Technology | Responsibility |
|---|---|
| Node.js | Backend runtime environment. |
| Express.js | REST API dan backend routing. |

## 9.3 Database

| Technology | Responsibility |
|---|---|
| PostgreSQL | Penyimpanan data relasional. |

## 9.4 Infrastructure

| Technology | Responsibility |
|---|---|
| Docker | Containerization aplikasi. |
| Docker Compose | Menjalankan frontend, backend, dan database dalam satu environment. |

## 9.5 Recommended Supporting Components

Komponen pendukung yang disarankan:

- JWT atau secure session authentication.
- Zod untuk request validation.
- Prisma ORM untuk database access dan migrations.
- React Router untuk frontend routing.
- TanStack Query untuk server-state management.
- React Hook Form untuk form management.
- A dedicated drag-and-drop library untuk Kanban Board.
- Object storage atau local storage abstraction untuk file attachments.
- Email service untuk invitation dan password recovery.

Komponen tersebut merupakan rekomendasi implementasi, bukan kewajiban untuk menggunakan seluruhnya.

---

# 10. DATABASE ENTITY OVERVIEW

Entitas utama yang dibutuhkan:

| Entity | Fungsi |
|---|---|
| users | Menyimpan akun pengguna. |
| workspaces | Menyimpan informasi workspace. |
| workspace_members | Menghubungkan pengguna dengan workspace dan role. |
| workspace_invitations | Menyimpan undangan anggota. |
| projects | Menyimpan informasi proyek. |
| project_members | Menghubungkan anggota dengan proyek. |
| tasks | Menyimpan informasi tugas. |
| task_watchers | Menyimpan pengguna yang mengikuti tugas. |
| subtasks | Menyimpan subtask. |
| task_comments | Menyimpan komentar. |
| comment_mentions | Menyimpan informasi mention pengguna. |
| attachments | Menyimpan metadata file. |
| notifications | Menyimpan notifikasi. |
| activity_logs | Menyimpan riwayat aktivitas. |
| labels | Menyimpan label tugas. |
| task_labels | Menghubungkan tugas dengan label. |
| user_notification_preferences | Menyimpan preferensi notifikasi. |

### Main Entity Relationships

- User memiliki banyak workspace melalui workspace_members.
- Workspace memiliki banyak anggota.
- Workspace memiliki banyak proyek.
- Project memiliki banyak project_members.
- Project memiliki banyak tasks.
- Task memiliki satu assignee utama.
- Task dapat memiliki banyak subtasks.
- Task memiliki banyak comments.
- Task dapat memiliki banyak attachments.
- Task dapat memiliki banyak labels.
- User dapat memiliki banyak notifications.
- Project dan task memiliki activity_logs.

---

# 11. PRODUCT SUCCESS METRICS

Keberhasilan TaskFlow dapat dievaluasi menggunakan indikator berikut:

1. **User Activation Rate:** Persentase pengguna baru yang berhasil membuat workspace atau bergabung ke workspace dan membuat proyek pertama.
2. **Task Completion Rate:** Persentase tugas aktif yang berhasil diselesaikan.
3. **Overdue Task Rate:** Persentase tugas aktif yang melewati deadline.
4. **Project Completion Rate:** Persentase proyek yang berhasil diselesaikan.
5. **Team Adoption Rate:** Persentase anggota yang aktif menggunakan platform.
6. **Collaboration Activity:** Jumlah komentar, mention, dan aktivitas kolaborasi.
7. **Task Cycle Time:** Rata-rata waktu yang dibutuhkan untuk menyelesaikan tugas sejak mulai dikerjakan.

---

# 12. FINAL PRODUCT DEFINITION

TaskFlow merupakan platform manajemen proyek dan pekerjaan yang mengintegrasikan workspace management, team management, project management, task management, Kanban visualization, team collaboration, notification system, dan productivity analytics.

Sistem dirancang menggunakan arsitektur berbasis role dan workspace sehingga setiap pengguna dapat mengelola aktivitas sesuai kewenangannya.

Prioritas pengembangan adalah memastikan seluruh alur utama berjalan secara konsisten, mulai dari pembuatan workspace, pengelolaan anggota, pembentukan proyek, distribusi pekerjaan, pemantauan status, hingga penyelesaian tugas.

**Prinsip utama pengembangan:**

- Setiap proyek harus memiliki struktur yang jelas.
- Setiap tugas harus memiliki tanggung jawab yang terdefinisi.
- Setiap perubahan pekerjaan harus tersimpan dan dapat ditelusuri.
- Setiap anggota harus memperoleh informasi yang relevan.
- Setiap data harus dilindungi melalui kontrol akses.
- Setiap statistik harus berasal dari data aktual sistem.

**End of Product Requirements Document.**