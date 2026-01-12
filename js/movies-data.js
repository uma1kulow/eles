// Enhanced movie data with video URLs for ELES
const moviesData = [
    {
        id: 1,
        title: {
            en: "The Matrix Resurrections",
            ru: "Матрица: Воскрешения",
            ky: "Матрица: Тирилүү"
        },
        description: {
            en: "Return to a world of two realities: one, everyday life; the other, what lies behind it. To find out if his reality is a construct, to truly know himself, Mr. Anderson will have to choose to follow the white rabbit once more.",
            ru: "Возвращение в мир двух реальностей: одна - повседневная жизнь; другая - то, что скрывается за ней. Чтобы выяснить, является ли его реальность конструкцией, по-настоящему познать себя, мистеру Андерсону придется выбрать следовать за белым кроликом еще раз.",
            ky: "Эки чындыктын дүйнөсүнө кайтуу: бири - күнүмдүк жашоо; экинчиси - анын артында жашырылган нерсе. Анын чындыгы конструкция экенин билүү үчүн, өзүн чынында таануу үчүн, мистер Андерсон дагы бир жолу ак коёнду ээрчүүнү тандашы керек."
        },
        poster: "https://images.unsplash.com/photo-1489599735734-79b4f9ab7b34?w=400&h=600&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1489599735734-79b4f9ab7b34?w=1920&h=1080&fit=crop",
        year: 2021,
        genre: {
            en: "Sci-Fi",
            ru: "Фантастика",
            ky: "Фантастика"
        },
        rating: 8.7,
        duration: "148 min",
        category: "sci-fi",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        cast: ["Keanu Reeves", "Carrie-Anne Moss", "Yahya Abdul-Mateen II", "Jessica Henwick"],
        featured: true
    },
    {
        id: 2,
        title: {
            en: "Inception",
            ru: "Начало",
            ky: "Башталыш"
        },
        description: {
            en: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
            ru: "Вор, который крадет корпоративные секреты с помощью технологии обмена снами, получает обратную задачу - внедрить идею в разум генерального директора.",
            ky: "Түш бөлүшүү технологиясы аркылуу корпоративдик сырларды уурдаган уурчуга генералдык директордун акылына идея орнотуу тапшырмасы берилет."
        },
        poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1920&h=1080&fit=crop",
        year: 2010,
        genre: {
            en: "Sci-Fi",
            ru: "Фантастика",
            ky: "Фантастика"
        },
        rating: 8.8,
        duration: "148 min",
        category: "sci-fi",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        cast: ["Leonardo DiCaprio", "Marion Cotillard", "Tom Hardy", "Ellen Page"],
        featured: true
    },
    {
        id: 3,
        title: {
            en: "The Dark Knight",
            ru: "Темный рыцарь",
            ky: "Караңгы рыцарь"
        },
        description: {
            en: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
            ru: "Когда угроза, известная как Джокер, сеет хаос и разрушения среди жителей Готэма, Бэтмен должен пройти одно из величайших психологических и физических испытаний своей способности бороться с несправедливостью.",
            ky: "Джокер деп аталган коркунуч Готэм элине кыйроо жана башаламандык алып келгенде, Бэтмен адилетсиздикке каршы күрөшүү жөндөмүнүн эң чоң психологиялык жана физикалык сыноосунан өтүшү керек."
        },
        poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=1920&h=1080&fit=crop",
        year: 2008,
        genre: {
            en: "Action",
            ru: "Боевик",
            ky: "Аракет"
        },
        rating: 9.0,
        duration: "152 min",
        category: "action",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine"],
        featured: true
    },
    {
        id: 4,
        title: {
            en: "Pulp Fiction",
            ru: "Криминальное чтиво",
            ky: "Кылмыштуу окуя"
        },
        description: {
            en: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
            ru: "Жизни двух киллеров мафии, боксера, гангстера и его жены, а также пары бандитов из закусочной переплетаются в четырех историях о насилии и искуплении.",
            ky: "Эки мафия киллеринин, боксердун, гангстердин жана анын аялынын, ошондой эле тамак-аш жайынан эки тонооччунун жашоосу зордук-зомбулук жана куткарылуу тууралуу төрт окуяда чырмалышат."
        },
        poster: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1920&h=1080&fit=crop",
        year: 1994,
        genre: {
            en: "Drama",
            ru: "Драма",
            ky: "Драма"
        },
        rating: 8.9,
        duration: "154 min",
        category: "drama",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
        trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
        cast: ["John Travolta", "Samuel L. Jackson", "Uma Thurman", "Bruce Willis"]
    },
    {
        id: 5,
        title: {
            en: "The Shawshank Redemption",
            ru: "Побег из Шоушенка",
            ky: "Шоушенктен качуу"
        },
        description: {
            en: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
            ru: "Два заключенных сближаются за несколько лет, находя утешение и окончательное искупление через акты обычной порядочности.",
            ky: "Эки туткун бир нече жыл бою жакындашып, кадимки адептүүлүк аркылуу жубаныч жана акыркы куткарылууну табышат."
        },
        poster: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&h=1080&fit=crop",
        year: 1994,
        genre: {
            en: "Drama",
            ru: "Драма",
            ky: "Драма"
        },
        rating: 9.3,
        duration: "142 min",
        category: "drama",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
        trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton", "William Sadler"]
    },
    {
        id: 6,
        title: {
            en: "Forrest Gump",
            ru: "Форрест Гамп",
            ky: "Форрест Гамп"
        },
        description: {
            en: "The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.",
            ru: "Президентства Кеннеди и Джонсона, война во Вьетнаме, Уотергейтский скандал и другие исторические события разворачиваются с точки зрения человека из Алабамы с IQ 75.",
            ky: "Кеннеди менен Джонсондун президенттиги, Вьетнам согушу, Уотергейт скандалы жана башка тарыхый окуялар IQ 75 болгон Алабама адамынын көз карашынан ачылат."
        },
        poster: "https://images.unsplash.com/photo-1489599735734-79b4f9ab7b34?w=400&h=600&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1489599735734-79b4f9ab7b34?w=1920&h=1080&fit=crop",
        year: 1994,
        genre: {
            en: "Comedy",
            ru: "Комедия",
            ky: "Комедия"
        },
        rating: 8.8,
        duration: "142 min",
        category: "comedy",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
        trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
        cast: ["Tom Hanks", "Robin Wright", "Gary Sinise", "Sally Field"]
    },
    {
        id: 7,
        title: {
            en: "The Godfather",
            ru: "Крестный отец",
            ky: "Крестный ата"
        },
        description: {
            en: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
            ru: "Стареющий патриарх династии организованной преступности передает контроль над своей тайной империей своему неохотному сыну.",
            ky: "Уюшкан кылмыш династиясынын карыган патриархы өзүнүн жашыруун империясынын башкаруусун каалабаган уулуна өткөрөт."
        },
        poster: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1920&h=1080&fit=crop",
        year: 1972,
        genre: {
            en: "Drama",
            ru: "Драма",
            ky: "Драма"
        },
        rating: 9.2,
        duration: "175 min",
        category: "drama",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4",
        trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        cast: ["Marlon Brando", "Al Pacino", "James Caan", "Robert Duvall"]
    },
    {
        id: 8,
        title: {
            en: "Titanic",
            ru: "Титаник",
            ky: "Титаник"
        },
        description: {
            en: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.",
            ru: "Семнадцатилетняя аристократка влюбляется в доброго, но бедного художника на борту роскошного, злополучного Титаника.",
            ky: "Он жети жаштагы аристократ кыз роскошный, бактысыз Титаниктин бортунда боорукер, бирок жакыр сүрөтчүгө ашык болот."
        },
        poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1920&h=1080&fit=crop",
        year: 1997,
        genre: {
            en: "Romance",
            ru: "Романтика",
            ky: "Романтика"
        },
        rating: 7.8,
        duration: "194 min",
        category: "romance",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        cast: ["Leonardo DiCaprio", "Kate Winslet", "Billy Zane", "Gloria Stuart"]
    },
    {
        id: 9,
        title: {
            en: "The Exorcist",
            ru: "Изгоняющий дьявола",
            ky: "Шайтанды кууучу"
        },
        description: {
            en: "When a teenage girl is possessed by a mysterious entity, her mother seeks the help of two priests to save her daughter.",
            ru: "Когда девочка-подросток одержима таинственной сущностью, ее мать обращается за помощью к двум священникам, чтобы спасти свою дочь.",
            ky: "Өспүрүм кыз жашыруун нерсе тарабынан ээленгенде, анасы кызын куткаруу үчүн эки дин кызматчысынан жардам сурайт."
        },
        poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=1920&h=1080&fit=crop",
        year: 1973,
        genre: {
            en: "Horror",
            ru: "Ужасы",
            ky: "Коркунуч"
        },
        rating: 8.0,
        duration: "122 min",
        category: "horror",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        cast: ["Ellen Burstyn", "Max von Sydow", "Lee J. Cobb", "Kitty Winn"]
    },
    {
        id: 10,
        title: {
            en: "Die Hard",
            ru: "Крепкий орешек",
            ky: "Катуу жаңгак"
        },
        description: {
            en: "An NYPD officer tries to save his wife and several others taken hostage by German terrorists during a Christmas party at the Nakatomi Plaza in Los Angeles.",
            ru: "Офицер полиции Нью-Йорка пытается спасти свою жену и нескольких других людей, взятых в заложники немецкими террористами во время рождественской вечеринки в Накатоми Плаза в Лос-Анджелесе.",
            ky: "Нью-Йорк полициясынын кызматкери Лос-Анджелестеги Накатоми Плазада Рождество майрамында немец террористтери тарабынан туткунга алынган аялын жана башка бир нече адамды куткарууга аракет кылат."
        },
        poster: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&h=1080&fit=crop",
        year: 1988,
        genre: {
            en: "Action",
            ru: "Боевик",
            ky: "Аракет"
        },
        rating: 8.2,
        duration: "132 min",
        category: "action",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
        cast: ["Bruce Willis", "Alan Rickman", "Bonnie Bedelia", "Reginald VelJohnson"]
    }
];

// User favorites (stored in localStorage)
let userFavorites = JSON.parse(localStorage.getItem('userFavorites')) || [];

// Get movies by category
function getMoviesByCategory(category) {
    if (category === 'all') {
        return moviesData;
    }
    return moviesData.filter(movie => movie.category === category);
}

// Get featured movies
function getFeaturedMovies() {
    return moviesData.filter(movie => movie.featured);
}

// Get trending movies (random selection for demo)
function getTrendingMovies() {
    return moviesData.sort(() => 0.5 - Math.random()).slice(0, 6);
}

// Get new releases (movies from recent years)
function getNewReleases() {
    return moviesData.filter(movie => movie.year >= 2010).sort((a, b) => b.year - a.year);
}

// Get top rated movies
function getTopRatedMovies() {
    return moviesData.sort((a, b) => b.rating - a.rating);
}

// Get movie by ID
function getMovieById(id) {
    return moviesData.find(movie => movie.id === parseInt(id));
}

// Search movies
function searchMovies(query) {
    const currentLang = languageManager.currentLanguage;
    return moviesData.filter(movie => 
        movie.title[currentLang].toLowerCase().includes(query.toLowerCase()) ||
        movie.description[currentLang].toLowerCase().includes(query.toLowerCase()) ||
        movie.genre[currentLang].toLowerCase().includes(query.toLowerCase()) ||
        movie.cast.some(actor => actor.toLowerCase().includes(query.toLowerCase()))
    );
}

// Favorites management
function addToFavorites(movieId) {
    if (!userFavorites.includes(movieId)) {
        userFavorites.push(movieId);
        localStorage.setItem('userFavorites', JSON.stringify(userFavorites));
        updateFavoritesCount();
        return true;
    }
    return false;
}

function removeFromFavorites(movieId) {
    const index = userFavorites.indexOf(movieId);
    if (index > -1) {
        userFavorites.splice(index, 1);
        localStorage.setItem('userFavorites', JSON.stringify(userFavorites));
        updateFavoritesCount();
        return true;
    }
    return false;
}

function isFavorite(movieId) {
    return userFavorites.includes(movieId);
}

function getFavoriteMovies() {
    return moviesData.filter(movie => userFavorites.includes(movie.id));
}

function updateFavoritesCount() {
    const favoritesCount = document.querySelector('.favorites-count');
    if (favoritesCount) {
        favoritesCount.textContent = userFavorites.length;
    }
}

// Get random movie
function getRandomMovie() {
    return moviesData[Math.floor(Math.random() * moviesData.length)];
}