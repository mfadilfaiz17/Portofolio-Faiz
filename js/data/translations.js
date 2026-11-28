// Data terjemahan EN / ID. Dimuat sebelum modul fitur.
const translations = {
    "en": {
        // Navbar
        "nav_home": "Home", "nav_about": "About", "nav_portfolio": "Portfolio", 
        "nav_certificates": "Certificates", "nav_contact": "Contact", "nav_download": "Download CV",
        "switch_btn": "[ EN ] / ID",
        
        // Hero
        "hero_build": "BUILD WITH", "hero_intelligent": "INTELLIGENT", "hero_experience": "EXPERIENCE",
        "hero_sub": "Digital solutions for the next era.",
        "hero_role": "AI & Junior Fullstack Developer",
        "hero_greeting": "Hi, I'm",
        "hero_desc": "Crafting reliable web applications powered by practical AI integrations. Dedicated to writing clean code, solving real-world problems, and continuously growing as an engineer.",
        
        // About
        "about_title_1": "About", "about_title_2": "Me",
        "about_p1": "I am a Computer Engineering Technology student at Indramayu State Polytechnic, deeply invested in software engineering and practical Artificial Intelligence. My academic foundation aligns closely with my technical expertise, allowing me to build robust backend architectures and research robotics.",
        "about_p2": "My primary focus lies in developing full-stack web applications that serve as interactive environments to deploy and test intelligent machine learning models, creating smarter user experiences.",
        
        // Portfolio & Modal
        "port_title": "Portfolio", "filter_all": "All", "filter_others": "Others (Activities)",
        "port_1_title": "Roblox Web Sentiment Analysis", "port_1_desc": "Building a Natural Language Processing model for sentiment analysis of Roblox app reviews on Playstore.",
        "port_2_title": "Kidney Disease Classification (CNN)", "port_2_desc": "Developing an AI CNN architecture model with 32 convolution neurons to classify kidney diseases based on CT SCAN results.",
        "port_3_title": "SportFo","port_3_desc": "A user-friendly application for booking sports arenas near you.",
        "port_4_title": "JDM Car Sell", "port_4_desc": "Building an automotive system for buying and selling Japanese Domestic Market (JDM) cars.",
        "port_5_title": "Web Matrix Calculator", "port_5_desc": "Creating an interactive matrix calculation system built into a calculator interface.",
        "port_6_title": "SummaAI", "port_6_desc": "A smart website with an automatic document summarization and action item extraction system.",
        "port_7_title": "SummaAI Launching", "port_7_desc": "Graphic design announcing the launch of a lightweight, fast AI-powered summarization website.",
        "modal_github": "View on GitHub",
        
        // Certificates
        "cert_title_1": "Certificates & ", "cert_title_2": "Achievements",
        "cert_all": "ALL", "cert_view": "View Gallery", "modal_cert_title": "All Certificates",
        
        // Contact
        "contact_title_1": "COLLAB FOR", "contact_title_2": "PROJECT?", "contact_title_3": "SAY HI!",
        "contact_desc": "Whether you have a specific idea or just want to explore possibilities, my inbox is always open for bold innovations.",
        "contact_label_name": "FULL NAME", "contact_label_email": "EMAIL ADDRESS", "contact_label_brief": "THE BRIEF",
        "contact_ph_name": "YOUR NAME", "contact_ph_email": "YOUR EMAIL", "contact_ph_brief": "WHAT'S ON YOUR MIND?",
        "contact_btn": "SEND MESSAGE",
        
        // Footer
        "footer_terms": "Terms of Use", "footer_privacy": "Privacy Policy", "footer_copy": "Â© 2026 Faiz. All rights reserved.",
        
        // Zora Chatbot
        "zora_trigger": "Zora Agent", "zora_header": "Zora (AI Agent)",
        "zora_msg_1": "Hello! I'm Zora. How can I help you with Faiz's CV, ML/DL skills, or portfolio?",
        "zora_sug_1": "Best projects?", "zora_sug_2": "How to contact?", "zora_sug_3": "Core skills?", 
        "zora_sug_4": "Faiz's hobbies?", "zora_sug_5": "Download ATS CV?",
        "zora_ph": "Type a question...",

        // Modal Portfolio Details (FIXED KEYS)
        "modal_ai_tool_title": "Roblox Web Sentiment Analysis",
        "modal_ai_tool_desc": "Building a Natural Language Processing (NLP) model to automatically analyze the sentiment of Roblox app reviews on Google Playstore.",
        "modal_cnn_medis_title": "Kidney Disease Classification (CNN)",
        "modal_cnn_medis_desc": "Developing an AI CNN architecture model with 32 convolution neurons. This system is used to classify kidney diseases based on CT Scan images with high accuracy.",
        "modal_design_sportfo_title": "SportFo",
        "modal_design_sportfo_desc": "A user-friendly application for booking sports arenas near you. Practical, simple, and easy to use from your home.",
        "modal_jdm_car_title": "JDM Car Sell",
        "modal_jdm_car_desc": "Building an automotive system for managing the buying and selling of Japanese Domestic Market (JDM) cars like Nissan Silvia S15, Skyline R34, and Mazda RX-7.",
        "modal_kalkulator_matrix_title": "The Matrix",
        "modal_kalkulator_matrix_desc": "Creating an interactive web system interface to perform complex linear algebra matrix calculations easily and quickly.",
        "modal_summa_ai_title": "SummaAI",
        "modal_summa_ai_desc": "A smart website featuring automatic document summarization and extraction of important action items for productivity needs.",
        "modal_summaai_launching_title": "Graphic Design Launching Web",
        "modal_summaai_launching_desc": "Graphic design for the launch of a lightweight, fast AI-based summarization website.",

        // Zora Bot Replies Dynamic
        "zora_reply_default": "Sorry, Zora hasn't been trained for that question yet. Please contact Faiz via the 'Contact' form.",
        "zora_reply_projects": "Faiz's best projects include the AI Productivity & Automation Tool built with FastAPI & SvelteKit, and a Medical CNN Classifier (93% accuracy)!",
        "zora_reply_skills": "Faiz masters Web Backend (FastAPI, Node.js), Data Science & AI (Python, TensorFlow/CNN), and IoT Hardware using ESP32.",
        "zora_reply_cv": "You can download Faiz's latest ATS CV in PDF format by clicking the 'Download CV' button on the top navigation bar.",
        "zora_reply_contact": "You can contact Faiz directly via the form on the 'Contact' page or by clicking the EMAIL button at the bottom left.",
        "zora_reply_hobbies": "Outside of coding, Faiz is active as a drummer and enjoys playing in futsal tournaments with his team."
    },
    "id": {
        // Navbar
        "nav_home": "Beranda", "nav_about": "Tentang", "nav_portfolio": "Portofolio", 
        "nav_certificates": "Sertifikat", "nav_contact": "Kontak", "nav_download": "Unduh CV",
        "switch_btn": "EN / [ ID ]",
        
        // Hero
        "hero_build": "BANGUN DENGAN", "hero_intelligent": "PENGALAMAN", "hero_experience": "CERDAS",
        "hero_sub": "Solusi digital untuk era berikutnya.",
        "hero_role": "AI & Junior Fullstack Developer",
        "hero_greeting": "Hai, Saya",
        "hero_desc": "Menciptakan aplikasi web andal yang didukung oleh integrasi AI praktis. Berdedikasi untuk menulis kode yang bersih, memecahkan masalah dunia nyata, dan terus berkembang sebagai engineer.",
        
        // About
        "about_title_1": "Tentang", "about_title_2": "Saya",
        "about_p1": "Saya adalah mahasiswa Teknologi Rekayasa Komputer di Politeknik Negeri Indramayu, sangat tertarik dengan rekayasa perangkat lunak dan Kecerdasan Buatan terapan. Landasan akademis saya sejalan dengan keahlian teknis saya, memungkinkan saya membangun arsitektur backend yang kuat dan melakukan riset robotika.",
        "about_p2": "Fokus utama saya terletak pada pengembangan aplikasi web full-stack yang berfungsi sebagai lingkungan interaktif untuk menerapkan dan menguji model machine learning cerdas, guna menciptakan pengalaman pengguna yang lebih cerdas.",
        
        // Portfolio & Modal
        "port_title": "Portofolio", "filter_all": "Semua", "filter_others": "Lainnya (Aktivitas)",
        "port_1_title": "Analisis Sentimen Roblox Web", "port_1_desc": "Membangun model Natural Language Processing untuk analisis sentimen penilaian aplikasi Roblox pada Playstore.",
        "port_2_title": "Klasifikasi Penyakit Ginjal (CNN)", "port_2_desc": "Mengembangkan model AI arsitektur CNN dengan 32 neuron konvolusi untuk klasifikasi penyakit ginjal berdasarkan hasil CT SCAN.",
        "port_3_title": "SportFo","port_3_desc": "Aplikasi yang mudah digunakan untuk memesan lapangan olahraga di sekitarmu.",
        "port_4_title": "Jual Beli Mobil JDM", "port_4_desc": "Membangun sistem otomotif jual beli mobil Japanese Domestic Market (JDM).",
        "port_5_title": "Kalkulator Matriks Web", "port_5_desc": "Membuat sistem perhitungan matriks yang diintegrasikan pada antarmuka kalkulator.",
        "port_6_title": "SummaAI", "port_6_desc": "Website cerdas dengan sistem peringkas isi dokumen secara otomatis serta penarikan poin tindakan.",
        "port_7_title": "Perilisan SummaAI", "port_7_desc": "Desain grafis untuk perilisan situs web peringkasan berbasis AI yang ringan dan cepat.",
        "modal_github": "Lihat di GitHub",
        
        // Certificates
        "cert_title_1": "Sertifikat & ", "cert_title_2": "Pencapaian",
        "cert_all": "SEMUA", "cert_view": "Lihat Galeri", "modal_cert_title": "Semua Sertifikat",
        
        // Contact
        "contact_title_1": "KOLABORASI", "contact_title_2": "PROYEK?", "contact_title_3": "SAPA SAYA!",
        "contact_desc": "Baik kamu memiliki ide spesifik atau sekadar ingin menjajaki kemungkinan, kotak masuk saya selalu terbuka untuk inovasi baru.",
        "contact_label_name": "NAMA LENGKAP", "contact_label_email": "ALAMAT EMAIL", "contact_label_brief": "PESAN / IDE",
        "contact_ph_name": "NAMA KAMU", "contact_ph_email": "EMAIL KAMU", "contact_ph_brief": "APA YANG ADA DI PIKIRANMU?",
        "contact_btn": "KIRIM PESAN",
        
        // Footer
        "footer_terms": "Syarat Penggunaan", "footer_privacy": "Kebijakan Privasi", "footer_copy": "Â© 2026 Faiz. Hak cipta dilindungi.",
        
        // Zora Chatbot
        "zora_trigger": "Agen Zora", "zora_header": "Zora (Agen AI)",
        "zora_msg_1": "Halo! Saya Zora. Ada yang bisa saya bantu terkait CV, keahlian ML/DL, atau portofolio Faiz?",
        "zora_sug_1": "Proyek terbaik?", "zora_sug_2": "Cara kontak?", "zora_sug_3": "Keahlian utama?", 
        "zora_sug_4": "Hobi Faiz?", "zora_sug_5": "Unduh CV ATS?",
        "zora_ph": "Ketik pertanyaan...",

        // Modal Portfolio Details (FIXED KEYS)
        "modal_ai_tool_title": "Analisis Sentimen Roblox Web",
        "modal_ai_tool_desc": "Membangun model Natural Language Processing (NLP) untuk menganalisis sentimen dari ulasan aplikasi Roblox di Google Playstore secara otomatis.",
        "modal_cnn_medis_title": "Klasifikasi Penyakit Ginjal (CNN)",
        "modal_cnn_medis_desc": "Mengembangkan model AI arsitektur CNN dengan 32 neuron konvolusi. Sistem ini digunakan untuk mengklasifikasikan penyakit ginjal berdasarkan citra hasil CT Scan dengan tingkat akurasi tinggi.",
        "modal_design_sportfo_title": "SportFo",
        "modal_design_sportfo_desc": "Sebuah aplikasi ramah pengguna booking arena olahraga yang ada disekitarmu. Praktis, simpel dan mudah digunakan dari rumahmu.",
        "modal_jdm_car_title": "JDM Car Sell",
        "modal_jdm_car_desc": "Membangun sistem otomotif untuk manajemen jual beli mobil Japanese Domestic Market (JDM) seperti Nissan Silvia S15, Skyline R34, dan Mazda RX-7.",
        "modal_kalkulator_matrix_title": "The Matrix",
        "modal_kalkulator_matrix_desc": "Membuat antarmuka sistem web interaktif untuk melakukan operasi perhitungan matriks aljabar linear yang kompleks dengan mudah dan cepat.",
        "modal_summa_ai_title": "SummaAI",
        "modal_summa_ai_desc": "Website cerdas dengan fitur meringkas isi dokumen secara otomatis serta mengekstrak poin tindakan penting untuk kebutuhan produktivitas.",
        "modal_summaai_launching_title": "Desain Grafis untuk Perilisan Website",
        "modal_summaai_launching_desc": "Desain grafis untuk peluncuran website peringkas berbasis AI yang ringan dan cepat.",

        // Zora Bot Replies Dynamic
        "zora_reply_default": "Maaf, Zora belum dilatih untuk pertanyaan itu. Silakan hubungi Faiz lewat form 'Contact'.",
        "zora_reply_projects": "Proyek terbaik Faiz di antaranya adalah AI Productivity & Automation Tool yang dibangun dengan FastAPI & SvelteKit, serta Medical CNN Classifier (akurasi 93%)!",
        "zora_reply_skills": "Faiz menguasai Web Backend (FastAPI, Node.js), Data Science & AI (Python, TensorFlow/CNN), serta IoT Hardware menggunakan ESP32.",
        "zora_reply_cv": "Kamu bisa mengunduh ATS CV terbaru berformat PDF milik Faiz dengan menekan tombol 'Download CV' di navigasi bar atas.",
        "zora_reply_contact": "Kamu bisa menghubungi Faiz secara langsung lewat form di halaman 'Contact' atau klik langsung tombol EMAIL di sisi kiri bawah.",
        "zora_reply_hobbies": "Di luar coding, Faiz aktif sebagai drummer musik dan juga gemar bermain turnamen futsal bersama tim."
    }
};
