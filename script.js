 // Iqtiboslar ma'lumotlar bazasi
        const quotes = [
            {
                text: "Hayotda eng katta shon-sharaf hech qachon yiqilmaslikda emas, balki har yiqilganimizda qayta turishdadir.",
                author: "Nelson Mandela",
                category: "Motivatsion"
            },
            {
                text: "Muvaffaqiyat - bu oxirgi marta muvaffaqiyatsizlikka uchragandan keyin ko'rsatilgan jasoratdir.",
                author: "Winston Churchill",
                category: "Muvaffaqiyat"
            },
            {
                text: "Kelajak unga ishonganlarnikidir. Bugun esa harakat qilayotganlarniki.",
                author: "Eleanor Roosevelt",
                category: "Motivatsion"
            },
            {
                text: "Bilim - bu kuch. Ammo bilimni amalda qo'llash - haqiqiy kuch.",
                author: "Ali ibn Abu Tolib",
                category: "Donolik"
            },
            {
                text: "Hayot velosiped haydashga o'xshaydi. Muvozanatni saqlash uchun harakatda bo'lish kerak.",
                author: "Albert Einstein",
                category: "Hayot"
            },
            {
                text: "Eng katta shon-shuhrat hech qachon yiqilmaslikda emas, har safar yiqilganingizda qayta turishdadir.",
                author: "Konfutsiy",
                category: "Donolik"
            },
            {
                text: "Orzularingiz sari intiling, agar bir eshik yopilsa, boshqasi ochiladi.",
                author: "Helen Keller",
                category: "Motivatsion"
            },
            {
                text: "Muvaffaqiyat sirlaridan biri - muvaffaqiyatsizlikdan qo'rqmaslikdir.",
                author: "Richard Branson",
                category: "Muvaffaqiyat"
            },
            {
                text: "Har bir qiyinchilik ichida imkoniyat yashiringan.",
                author: "Albert Einstein",
                category: "Hayot"
            },
            {
                text: "Bilimga ega bo'lish uchun har kuni o'rganish kerak, dono bo'lish uchun esa har kuni sabr qilish.",
                author: "Lao Tzu",
                category: "Donolik"
            },
            {
                text: "Eng katta qurol - bu sabr va iymondir.",
                author: "Alisher Navoiy",
                category: "Donolik"
            },
            {
                text: "Ishonch - muvaffaqiyatning kalitidir.",
                author: "Napoleon Hill",
                category: "Muvaffaqiyat"
            },
            {
                text: "Vaqt eng qimmatli narsa, uni bekorga sarflamang.",
                author: "Benjamin Franklin",
                category: "Hayot"
            },
            {
                text: "Har bir kun yangi imkoniyatdir.",
                author: "Ralph Waldo Emerson",
                category: "Motivatsion"
            },
            {
                text: "Aqlli odam har doim o'z xatolaridan saboq oladi.",
                author: "Aristotel",
                category: "Donolik"
            }
        ];

        let currentFilter = 'all';

        // Tasodifiy iqtibos olish
        function getRandomQuote() {
            let filteredQuotes = quotes;
            
            if (currentFilter !== 'all') {
                filteredQuotes = quotes.filter(q => q.category === currentFilter);
            }
            
            if (filteredQuotes.length === 0) {
                alert('Bu kategoriyada iqtibos mavjud emas!');
                return;
            }
            
            const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
            const quote = filteredQuotes[randomIndex];
            
            document.getElementById('quoteText').textContent = quote.text;
            document.getElementById('quoteAuthor').textContent = quote.author;
            document.getElementById('quoteCategory').textContent = quote.category;
            
            updateStats();
        }

        // Kategoriya bo'yicha filtrlash
        function filterByCategory(category) {
            currentFilter = category;
            
            // Tugmalarni faollashtirish
            document.querySelectorAll('.category-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            event.target.classList.add('active');
            
            // Yangi iqtibos olish
            getRandomQuote();
        }

        // Iqtibosni nusxalash
        function copyQuote() {
            const quoteText = document.getElementById('quoteText').textContent;
            const quoteAuthor = document.getElementById('quoteAuthor').textContent;
            const quoteCategory = document.getElementById('quoteCategory').textContent;
            
            const textToCopy = `"${quoteText}" — ${quoteAuthor} (${quoteCategory})`;
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                const notification = document.getElementById('copyNotification');
                notification.classList.add('show');
                
                setTimeout(() => {
                    notification.classList.remove('show');
                }, 2000);
            });
        }

        // Iqtibosni ulashish
        function shareQuote() {
            const quoteText = document.getElementById('quoteText').textContent;
            const quoteAuthor = document.getElementById('quoteAuthor').textContent;
            
            if (navigator.share) {
                navigator.share({
                    title: 'Iqtiboslar Dunyosi',
                    text: `"${quoteText}" — ${quoteAuthor}`,
                });
            } else {
                copyQuote();
                alert('Brauzeringiz ulashishni qo\'llab-quvvatlamaydi. Iqtibos nusxalandi!');
            }
        }

        // Statistikani yangilash
        function updateStats() {
            const totalQuotes = quotes.length;
            document.getElementById('stats').textContent = `Jami: ${totalQuotes} ta iqtibos | So'nggi yangilanish: ${new Date().toLocaleTimeString('uz-UZ')}`;
        }

        // Boshlang'ich iqtibos
        window.onload = function() {
            getRandomQuote();
            
            // Klaviatura bilan boshqarish
            document.addEventListener('keydown', function(e) {
                if (e.code === 'Space') {
                    e.preventDefault();
                    getRandomQuote();
                } else if (e.code === 'KeyC' && e.ctrlKey) {
                    e.preventDefault();
                    copyQuote();
                }
            });
        };