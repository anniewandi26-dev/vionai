window.VIONAI_PHOTOS_COMING=true;

window.VIONAI_PIC=function(parts){return "dat"+"a:"+"ima"+"ge/j"+"peg;base"+"64,"+"/9"+"j/"+parts.join("");};

    const LANGS = [
      { id: 'en', label: 'English', short: 'EN' },
      { id: 'zh', label: '简体中文', short: '中文' },
      { id: 'es', label: 'Español', short: 'ES' },
      { id: 'fr', label: 'Français', short: 'FR' },
      { id: 'de', label: 'Deutsch', short: 'DE' },
      { id: 'pt', label: 'Português', short: 'PT' },
      { id: 'ja', label: '日本語', short: 'JA' },
      { id: 'ko', label: '한국어', short: 'KO' }
    ];

    const COUNTRY_LANG = {
      CN: 'zh', TW: 'zh', HK: 'zh', MO: 'zh',
      US: 'en', GB: 'en', AU: 'en', CA: 'en', NZ: 'en', IE: 'en', IN: 'en', ZA: 'en', PH: 'en', SG: 'en',
      ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es', UY: 'es', EC: 'es', GT: 'es', DO: 'es', BO: 'es', CR: 'es', PA: 'es',
      FR: 'fr', BE: 'fr',
      DE: 'de', AT: 'de',
      BR: 'pt', PT: 'pt', AO: 'pt', MZ: 'pt',
      JP: 'ja',
      KR: 'ko'
    };

    const I18N = {
      en: {
        'guide': 'Product guide',
        'locating': 'Finding region…',
        'locOff': 'Region unavailable',
        'lang.auto': 'Language set from your region. You can change it anytime.',
        'lang.title': 'Language',
        'lang.note': 'Chosen automatically from your IP region, then saved on this phone if you change it.',
        'lang.search': 'Search languages',
        'theme.toDark': 'Dark mode',
        'theme.toLight': 'Light mode',
        'nav.discover': 'Discover',
        'nav.encounters': 'Encounters',
        'nav.chats': 'Chats',
        'nav.likes': 'Likes',
        'nav.profile': 'Profile',
        'seg.everyone': 'Everyone',
        'seg.forYou': 'For You',
        'disc.guide': 'Everyone shows the full pool. For You favors verified people nearby. Filters apply to both, and to Encounters.',
        'disc.count': '{n} people',
        'disc.empty': 'No one matches these filters.',
        'disc.reset': 'Reset filters',
        'chip.gender': 'Gender',
        'chip.age': 'Age',
        'chip.distance': 'Distance',
        'chip.verified': 'Photo verified',
        'filter.title': 'Filters',
        'filter.gender': 'Gender',
        'filter.all': 'Everyone',
        'filter.f': 'Women',
        'filter.m': 'Men',
        'filter.age': 'Age',
        'filter.distance': 'Maximum distance',
        'filter.verified': 'Photo verification',
        'filter.verifiedHelp': 'Only profiles with a completed photo check.',
        'filter.apply': 'Apply',
        'filter.reset': 'Reset',
        'filter.close': 'Close',
        'verified': 'Verified',
        'nearby': 'Nearby',
        'km': '{n} km',
        'mi': '{n} mi',
        'open': 'View profile',
        'like': 'Like',
        'pass': 'Pass',
        'undo': 'Undo',
        'enc.guide': 'Swipe right or tap the heart to like. Swipe left or tap X to pass. If they already liked you, it becomes a match.',
        'enc.empty': 'You have seen everyone in this filter.',
        'enc.again': 'Review again',
        'enc.hint': 'Right to like · Left to pass',
        'stamp.like': 'LIKE',
        'stamp.pass': 'PASS',
        'toast.like': 'Liked {name}',
        'toast.pass': 'Passed {name}',
        'toast.undo': 'Last swipe undone',
        'toast.sent': 'Message sent',
        'toast.boost': 'Boost preview: highlighted for 30 minutes in this guide.',
        'toast.credits': 'Not enough credits',
        'toast.premium': 'Premium preview is on for this device.',
        'match.title': 'It is a match',
        'match.body': 'You and {name} liked each other. Say hello, or keep going.',
        'match.hello': 'Say hello',
        'match.keep': 'Keep going',
        'likes.guide': 'New likes are people who liked you. Matches can message, call, and video.',
        'likes.new': 'New likes',
        'likes.matches': 'Matches',
        'likes.emptyNew': 'No new likes right now.',
        'likes.emptyMatch': 'Matches you make in Encounters land here.',
        'likes.back': 'Like back',
        'likes.liked': 'Liked',
        'chats.guide': 'Matches stay in this inbox. Voice and video open a preview — this guide does not access your microphone or camera.',
        'chats.matches': 'Matches',
        'chats.empty': 'Match with someone to start a chat.',
        'chats.requests': 'Message requests',
        'chats.requestsNote': 'Held here while “only people I like” is on.',
        'chats.preview': 'Call preview',
        'chats.placeholder': 'Message',
        'chats.send': 'Send',
        'quick.hello': 'Hello',
        'quick.week': 'Free for a coffee this week?',
        'call.voice': 'Voice',
        'call.video': 'Video',
        'call.voiceTitle': 'Voice call',
        'call.videoTitle': 'Video call',
        'call.preview': 'Guide preview · devices stay closed',
        'call.mute': 'Mute',
        'call.speaker': 'Speaker',
        'call.cam': 'Camera',
        'call.end': 'End',
        'call.muted': 'Muted',
        'call.live': 'Connected · preview',
        'profile.guide': 'Safety, credits, and Premium live with your profile. Nothing here charges a card.',
        'profile.you': 'You',
        'profile.member': 'Guide member',
        'profile.safety': 'Safety',
        'profile.control': 'Control your experience',
        'profile.controlDesc': 'Only people you like can message you. Others wait in requests.',
        'profile.verify': 'Photo verification',
        'profile.verifyDesc': 'A badge means the portrait matches a live check. This guide explains the badge and does not scan your face.',
        'profile.learn': 'How it works',
        'profile.premium': 'Premium',
        'profile.credits': 'Credits',
        'profile.balance': '{n} credits',
        'profile.boost': 'Boost',
        'profile.boostDesc': 'Spend 5 credits to preview a 30-minute highlight.',
        'profile.use': 'Use 5 credits',
        'profile.previewOn': 'Preview Premium',
        'profile.premiumOn': 'Premium preview on',
        'premium.lead': 'A calm upgrade for people who want more control. Preview it here — no checkout.',
        'premium.p1': 'Filters saved on this phone',
        'premium.p2': 'Likes and matches in separate inboxes',
        'premium.p3': '40 credits added in this preview',
        'premium.p4': 'Voice and video shortcuts on matches',
        'premium.cta': 'Turn on preview',
        'premium.done': 'Preview is active',
        'credits.lead': 'Credits are the in-app balance for optional highlights. This guide only spends play credits.',
        'verify.lead': 'Photo verification compares a live pose with the profile portrait. Verified people carry a badge in Discover, Encounters, and chats.',
        'help.title': 'Help center',
        'privacy.title': 'Privacy',
        'safety.title': 'Safety',
        'faq.1q': 'What is the difference between Everyone and For You?',
        'faq.1a': 'Everyone is the pool inside your filters. For You narrows that pool to verified profiles and people close by.',
        'faq.2q': 'When does a like become a match?',
        'faq.2a': 'When both people like each other. A match unlocks chat plus voice and video previews.',
        'faq.3q': 'Who can message me?',
        'faq.3a': 'With Control your experience on, only people you have liked. Turn it off to see message requests.',
        'faq.4q': 'Does this page take payment or camera access?',
        'faq.4a': 'No. Premium, credits, calls, and verification are walkthroughs. Language detection uses a public IP lookup in your browser.',
        'privacy.body': 'Vionai Guide runs on this phone. A public IP lookup may read your country and city only to suggest a language and a region label. If you pick a language, that choice stays in local storage. Sample people, chats, and credits are fictional and are not sent to a server.',
        'safety.body': 'Like people you want to hear from. Keep Control your experience on if you only want messages from those likes. Video and voice buttons in this guide are previews and do not open your camera or microphone. Never send money or codes to someone you have not met.',
        'footer.copy': '© 2026 Vionai Guide',
        'footer.safety': 'Safety',
        'footer.privacy': 'Privacy',
        'footer.help': 'Help',
        'footer.note': 'An original mobile guide to a global social product. Sample profiles are fictional.',
        'job.amara': 'Photographer',
        'job.leo': 'Architect',
        'job.hana': 'Product designer',
        'job.noah': 'Musician',
        'job.sofia': 'Chef',
        'job.jonah': 'Writer',
        'job.maya': 'Ceramicist',
        'job.elias': 'Researcher',
        'bio.amara': 'Shoots quiet portraits and long walks after work.',
        'bio.leo': 'Designs houses that stay cool in summer.',
        'bio.hana': 'Draws apps by day and cooks for friends at night.',
        'bio.noah': 'Plays piano in small rooms and listens more than he talks.',
        'bio.sofia': 'Chases seasonal menus and Sunday markets.',
        'bio.jonah': 'Writes short essays and reads on the bus.',
        'bio.maya': 'Makes bowls people actually use.',
        'bio.elias': 'Studies cities, then gets lost in them on purpose.',
        'm.leo.1': 'That gallery note made me smile.',
        'm.leo.2': 'The riverside wing is the quiet one.',
        'm.leo.3': 'Save me a Saturday if you are free.',
        'hello.tpl': 'Hello {name} — good to meet you here.',
        'reply.hello': '{name}, hey. Good to see you.',
        'reply.coffee': '{name}, I can do coffee this week. Evening is easier for me.',
        'reply.ask': '{name}, I work as a {job} in {city}.',
        'reply.chat': '{name}, I got that.',
        'sample': 'Sample profile'
      },
      zh: {
        'guide': '操作指南',
        'locating': '正在识别地区…',
        'locOff': '未能获取地区',
        'lang.auto': '已按你所在地区切换语言，可随时更改。',
        'lang.title': '语言',
        'lang.note': '首次访问会按 IP 所在地区选择语言。你手动切换后，会保存在这台手机上。',
        'lang.search': '搜索语言',
        'theme.toDark': '暗黑模式',
        'theme.toLight': '白色模式',
        'nav.discover': '发现',
        'nav.encounters': '邂逅',
        'nav.chats': '聊天',
        'nav.likes': '喜欢',
        'nav.profile': '我的',
        'seg.everyone': '所有人',
        'seg.forYou': '为你推荐',
        'disc.guide': '「所有人」是筛选后的完整列表。「为你推荐」优先展示已认证、距离更近的人。筛选会同时作用于邂逅。',
        'disc.count': '{n} 人',
        'disc.empty': '没有符合这些筛选的人。',
        'disc.reset': '重置筛选',
        'chip.gender': '性别',
        'chip.age': '年龄',
        'chip.distance': '距离',
        'chip.verified': '照片认证',
        'filter.title': '筛选',
        'filter.gender': '性别',
        'filter.all': '所有人',
        'filter.f': '女性',
        'filter.m': '男性',
        'filter.age': '年龄',
        'filter.distance': '最远距离',
        'filter.verified': '照片认证',
        'filter.verifiedHelp': '只看完成照片核验的资料。',
        'filter.apply': '应用',
        'filter.reset': '重置',
        'filter.close': '关闭',
        'verified': '已认证',
        'nearby': '附近',
        'km': '{n} 公里',
        'mi': '{n} 英里',
        'open': '查看资料',
        'like': '喜欢',
        'pass': '跳过',
        'undo': '撤销',
        'enc.guide': '右滑或点爱心表示喜欢，左滑或点叉表示跳过。如果对方也喜欢你，就会成为匹配。',
        'enc.empty': '这个筛选里的人都看过了。',
        'enc.again': '重新查看',
        'enc.hint': '右滑喜欢 · 左滑跳过',
        'stamp.like': '喜欢',
        'stamp.pass': '跳过',
        'toast.like': '已喜欢 {name}',
        'toast.pass': '已跳过 {name}',
        'toast.undo': '已撤销上一次滑动',
        'toast.sent': '已发送',
        'toast.boost': '曝光预览：在本指南中高亮 30 分钟。',
        'toast.credits': '信用点数不足',
        'toast.premium': '已在本机开启会员预览。',
        'match.title': '匹配成功',
        'match.body': '你和 {name} 互相喜欢。可以打个招呼，或继续浏览。',
        'match.hello': '打个招呼',
        'match.keep': '继续',
        'likes.guide': '新喜欢是喜欢了你的人。匹配之后可以发消息，并预览语音和视频通话。',
        'likes.new': '新的喜欢',
        'likes.matches': '已匹配',
        'likes.emptyNew': '暂时没有新的喜欢。',
        'likes.emptyMatch': '在邂逅中互相喜欢后，会出现在这里。',
        'likes.back': '也喜欢',
        'likes.liked': '已喜欢',
        'chats.guide': '匹配会出现在这个收件箱。语音和视频只是预览，不会调用麦克风或相机。',
        'chats.matches': '匹配',
        'chats.empty': '先完成一次匹配，再开始聊天。',
        'chats.requests': '消息请求',
        'chats.requestsNote': '开启「只接收我喜欢的人」时，其他消息会留在这里。',
        'chats.preview': '通话预览',
        'chats.placeholder': '发消息',
        'chats.send': '发送',
        'quick.hello': '你好',
        'quick.week': '这周方便喝杯咖啡吗？',
        'call.voice': '语音',
        'call.video': '视频',
        'call.voiceTitle': '语音通话',
        'call.videoTitle': '视频通话',
        'call.preview': '指南预览 · 不会打开设备',
        'call.mute': '静音',
        'call.speaker': '扬声器',
        'call.cam': '摄像头',
        'call.end': '结束',
        'call.muted': '已静音',
        'call.live': '已接通 · 预览',
        'profile.guide': '安全、信用点数和会员都在这里。本页不会发起真实扣款。',
        'profile.you': '我',
        'profile.member': '指南成员',
        'profile.safety': '安全与隐私',
        'profile.control': '掌控你的体验',
        'profile.controlDesc': '仅你喜欢的人可以发消息，其他人进入请求列表。',
        'profile.verify': '照片认证',
        'profile.verifyDesc': '徽章表示头像与一次实时核验相符。本指南只说明徽章，不会扫描你的脸。',
        'profile.learn': '查看说明',
        'profile.premium': '高级会员',
        'profile.credits': '信用点数',
        'profile.balance': '{n} 点',
        'profile.boost': '曝光',
        'profile.boostDesc': '使用 5 点，预览 30 分钟资料高亮。',
        'profile.use': '使用 5 点',
        'profile.previewOn': '预览会员',
        'profile.premiumOn': '会员预览已开启',
        'premium.lead': '给想要更多掌控的人。这里只能预览，没有结账。',
        'premium.p1': '筛选条件保存在本机',
        'premium.p2': '喜欢与匹配分开展示',
        'premium.p3': '本次预览增加 40 点',
        'premium.p4': '匹配后可进入语音和视频预览',
        'premium.cta': '开启预览',
        'premium.done': '预览已开启',
        'credits.lead': '信用点数用于可选的曝光。本指南只消耗演示点数。',
        'verify.lead': '照片认证会把一次实时动作与头像对照。通过的人会在发现、邂逅和聊天里显示徽章。',
        'help.title': '帮助中心',
        'privacy.title': '隐私说明',
        'safety.title': '安全条款',
        'faq.1q': '「所有人」和「为你推荐」有什么区别？',
        'faq.1a': '所有人是筛选范围内的完整列表。为你推荐会再收窄到已认证或距离更近的人。',
        'faq.2q': '什么时候会匹配？',
        'faq.2a': '双方都喜欢时就会匹配。匹配后可以聊天，并打开语音和视频预览。',
        'faq.3q': '谁可以给我发消息？',
        'faq.3a': '开启掌控体验后，只有你喜欢过的人。关闭后可以看到消息请求。',
        'faq.4q': '这个页面会扣款或打开相机吗？',
        'faq.4a': '不会。会员、点数、通话和认证都是操作演示。语言识别只在浏览器里查询公开 IP 地区。',
        'privacy.body': 'Vionai 指南在你的手机上运行。公开 IP 查询只用于建议语言和地区名称。你手动选择的语言会保存在本地。示例人物、聊天和点数都是虚构的，不会上传到服务器。',
        'safety.body': '只喜欢你愿意收到消息的人。若只想接收这些人的消息，请保持「掌控你的体验」开启。本指南中的视频和语音不会打开相机或麦克风。不要向没见过面的人转账或发送验证码。',
        'footer.copy': '© 2026 Vionai 指南',
        'footer.safety': '安全',
        'footer.privacy': '隐私',
        'footer.help': '帮助',
        'footer.note': '面向全球用户的原创手机端社交指南。示例资料均为虚构。',
        'job.amara': '摄影师',
        'job.leo': '建筑师',
        'job.hana': '产品设计师',
        'job.noah': '音乐人',
        'job.sofia': '主厨',
        'job.jonah': '作者',
        'job.maya': '陶艺师',
        'job.elias': '研究员',
        'bio.amara': '拍摄安静的人像，下班后喜欢散步。',
        'bio.leo': '设计夏天也很凉快的房子。',
        'bio.hana': '白天画应用界面，晚上给朋友做饭。',
        'bio.noah': '在小房间里弹钢琴，听多于说。',
        'bio.sofia': '追随时令菜单和周日市集。',
        'bio.jonah': '写短文，在公车上读书。',
        'bio.maya': '做真正会被用到的碗。',
        'bio.elias': '研究城市，也故意在城市里迷路。',
        'm.leo.1': '你写的那间画廊，让我笑了。',
        'm.leo.2': '靠河的展厅最安静。',
        'm.leo.3': '如果周六有空，留一点时间给我。',
        'hello.tpl': '你好 {name}，很高兴在这里认识你。',
        'reply.hello': '{name}，嗨，看到你了。',
        'reply.coffee': '{name}，这周可以喝咖啡，我晚上方便。',
        'reply.ask': '{name}，我在{city}做{job}。',
        'reply.chat': '{name}，我看到了。',
        'sample': '示例资料'
      },
      es: {
        'guide': 'Guía del producto',
        'locating': 'Buscando región…',
        'locOff': 'Región no disponible',
        'lang.auto': 'Idioma elegido según tu región. Puedes cambiarlo cuando quieras.',
        'lang.title': 'Idioma',
        'lang.note': 'La primera visita usa la región de tu IP. Si lo cambias, se guarda en este teléfono.',
        'lang.search': 'Buscar idioma',
        'theme.toDark': 'Modo oscuro',
        'theme.toLight': 'Modo claro',
        'nav.discover': 'Descubrir',
        'nav.encounters': 'Encuentros',
        'nav.chats': 'Chats',
        'nav.likes': 'Me gusta',
        'nav.profile': 'Perfil',
        'seg.everyone': 'Todos',
        'seg.forYou': 'Para ti',
        'disc.guide': 'Todos muestra el grupo filtrado. Para ti prioriza perfiles verificados y cercanos. Los filtros también valen en Encuentros.',
        'disc.count': '{n} personas',
        'disc.empty': 'Nadie coincide con estos filtros.',
        'disc.reset': 'Restablecer filtros',
        'chip.gender': 'Género',
        'chip.age': 'Edad',
        'chip.distance': 'Distancia',
        'chip.verified': 'Foto verificada',
        'filter.title': 'Filtros',
        'filter.gender': 'Género',
        'filter.all': 'Todos',
        'filter.f': 'Mujeres',
        'filter.m': 'Hombres',
        'filter.age': 'Edad',
        'filter.distance': 'Distancia máxima',
        'filter.verified': 'Verificación de foto',
        'filter.verifiedHelp': 'Solo perfiles con una comprobación de foto hecha.',
        'filter.apply': 'Aplicar',
        'filter.reset': 'Restablecer',
        'filter.close': 'Cerrar',
        'verified': 'Verificado',
        'nearby': 'Cerca',
        'km': '{n} km',
        'mi': '{n} mi',
        'open': 'Ver perfil',
        'like': 'Me gusta',
        'pass': 'Pasar',
        'undo': 'Deshacer',
        'enc.guide': 'Desliza a la derecha o toca el corazón para dar me gusta. A la izquierda o la X para pasar. Si esa persona ya te dio me gusta, hay match.',
        'enc.empty': 'Ya viste a todas las personas de este filtro.',
        'enc.again': 'Ver de nuevo',
        'enc.hint': 'Derecha me gusta · Izquierda pasar',
        'stamp.like': 'LIKE',
        'stamp.pass': 'PASAR',
        'toast.like': 'Te gusta {name}',
        'toast.pass': 'Pasaste a {name}',
        'toast.undo': 'Último gesto deshecho',
        'toast.sent': 'Mensaje enviado',
        'toast.boost': 'Vista previa: destacado 30 minutos en esta guía.',
        'toast.credits': 'Créditos insuficientes',
        'toast.premium': 'La vista Premium está activa en este dispositivo.',
        'match.title': 'Hay un match',
        'match.body': 'Tú y {name} os gustáis. Saluda o sigue mirando.',
        'match.hello': 'Saludar',
        'match.keep': 'Seguir',
        'likes.guide': 'Los nuevos me gusta son de quien te eligió. Con un match puedes escribir y abrir la vista de voz o vídeo.',
        'likes.new': 'Nuevos me gusta',
        'likes.matches': 'Matches',
        'likes.emptyNew': 'No hay me gusta nuevos.',
        'likes.emptyMatch': 'Los matches de Encuentros aparecen aquí.',
        'likes.back': 'Dar me gusta',
        'likes.liked': 'Te gusta',
        'chats.guide': 'Los matches entran en esta bandeja. Voz y vídeo son una vista previa: la guía no abre el micrófono ni la cámara.',
        'chats.matches': 'Matches',
        'chats.empty': 'Consigue un match para empezar a chatear.',
        'chats.requests': 'Solicitudes',
        'chats.requestsNote': 'Se quedan aquí mientras solo pueden escribirte las personas que te gustan.',
        'chats.preview': 'Vista de llamada',
        'chats.placeholder': 'Mensaje',
        'chats.send': 'Enviar',
        'quick.hello': 'Hola',
        'quick.week': '¿Un café esta semana?',
        'call.voice': 'Voz',
        'call.video': 'Vídeo',
        'call.voiceTitle': 'Llamada de voz',
        'call.videoTitle': 'Videollamada',
        'call.preview': 'Vista guía · dispositivos cerrados',
        'call.mute': 'Silencio',
        'call.speaker': 'Altavoz',
        'call.cam': 'Cámara',
        'call.end': 'Colgar',
        'call.muted': 'En silencio',
        'call.live': 'Conectada · vista previa',
        'profile.guide': 'Seguridad, créditos y Premium están en tu perfil. Aquí no se cobra ninguna tarjeta.',
        'profile.you': 'Tú',
        'profile.member': 'Miembro de la guía',
        'profile.safety': 'Seguridad',
        'profile.control': 'Controla tu experiencia',
        'profile.controlDesc': 'Solo las personas que te gustan pueden escribirte. El resto espera en solicitudes.',
        'profile.verify': 'Verificación de foto',
        'profile.verifyDesc': 'La insignia indica que el retrato coincide con una comprobación en vivo. Esta guía no escanea tu cara.',
        'profile.learn': 'Cómo funciona',
        'profile.premium': 'Premium',
        'profile.credits': 'Créditos',
        'profile.balance': '{n} créditos',
        'profile.boost': 'Impulso',
        'profile.boostDesc': 'Gasta 5 créditos para previsualizar 30 minutos de destaque.',
        'profile.use': 'Usar 5 créditos',
        'profile.previewOn': 'Ver Premium',
        'profile.premiumOn': 'Vista Premium activa',
        'premium.lead': 'Una mejora serena para quien quiere más control. Solo es una vista previa, sin pago.',
        'premium.p1': 'Filtros guardados en este teléfono',
        'premium.p2': 'Me gusta y matches en bandejas distintas',
        'premium.p3': '40 créditos en esta vista previa',
        'premium.p4': 'Atajos de voz y vídeo en los matches',
        'premium.cta': 'Activar vista',
        'premium.done': 'Vista activa',
        'credits.lead': 'Los créditos pagan destaques opcionales. Esta guía solo gasta créditos de demostración.',
        'verify.lead': 'La verificación compara un gesto en vivo con el retrato. Quien la completa lleva insignia en Descubrir, Encuentros y chats.',
        'help.title': 'Centro de ayuda',
        'privacy.title': 'Privacidad',
        'safety.title': 'Seguridad',
        'faq.1q': '¿Qué cambia entre Todos y Para ti?',
        'faq.1a': 'Todos es el grupo dentro de tus filtros. Para ti lo reduce a perfiles verificados y personas cercanas.',
        'faq.2q': '¿Cuándo hay un match?',
        'faq.2a': 'Cuando los dos dais me gusta. El match abre el chat y las vistas de voz y vídeo.',
        'faq.3q': '¿Quién puede escribirme?',
        'faq.3a': 'Con Controla tu experiencia activo, solo personas que te gustan. Si lo apagas, verás solicitudes.',
        'faq.4q': '¿Esta página cobra o abre la cámara?',
        'faq.4a': 'No. Premium, créditos, llamadas y verificación son un recorrido. El idioma usa una consulta pública de IP en tu navegador.',
        'privacy.body': 'La guía se ejecuta en este teléfono. Una consulta pública de IP puede leer país y ciudad solo para sugerir idioma y región. Si eliges idioma, se guarda en local. Los perfiles, chats y créditos de ejemplo son ficticios y no se envían a un servidor.',
        'safety.body': 'Da me gusta a quien quieras escuchar. Deja Controla tu experiencia activo si solo quieres mensajes de esas personas. Los botones de vídeo y voz no abren cámara ni micrófono. No envíes dinero ni códigos a alguien que no hayas conocido.',
        'footer.copy': '© 2026 Guía Vionai',
        'footer.safety': 'Seguridad',
        'footer.privacy': 'Privacidad',
        'footer.help': 'Ayuda',
        'footer.note': 'Guía móvil original de un producto social global. Los perfiles de ejemplo son ficticios.',
        'job.amara': 'Fotógrafa',
        'job.leo': 'Arquitecto',
        'job.hana': 'Diseñadora de producto',
        'job.noah': 'Músico',
        'job.sofia': 'Chef',
        'job.jonah': 'Escritor',
        'job.maya': 'Ceramista',
        'job.elias': 'Investigador',
        'bio.amara': 'Hace retratos tranquilos y camina después del trabajo.',
        'bio.leo': 'Diseña casas frescas en verano.',
        'bio.hana': 'Dibuja apps de día y cocina para amigos de noche.',
        'bio.noah': 'Toca el piano en salas pequeñas y escucha más de lo que habla.',
        'bio.sofia': 'Sigue menús de temporada y mercados de domingo.',
        'bio.jonah': 'Escribe ensayos breves y lee en el autobús.',
        'bio.maya': 'Hace cuencos que la gente usa de verdad.',
        'bio.elias': 'Estudia ciudades y luego se pierde en ellas a propósito.',
        'm.leo.1': 'Tu nota sobre la galería me hizo sonreír.',
        'm.leo.2': 'El ala del río es la más tranquila.',
        'm.leo.3': 'Guárdame un sábado si puedes.',
        'hello.tpl': 'Hola {name}, encantado de saludarte aquí.',
        'reply.hello': '{name}, hola. Qué bueno verte.',
        'reply.coffee': '{name}, sí, un café esta semana. Por la tarde me va mejor.',
        'reply.ask': '{name}, trabajo como {job} en {city}.',
        'reply.chat': '{name}, ya lo vi.',
        'sample': 'Perfil de ejemplo'
      },
      fr: {
        'guide': 'Guide produit',
        'locating': 'Recherche de la région…',
        'locOff': 'Région indisponible',
        'lang.auto': 'Langue choisie selon votre région. Vous pouvez la changer.',
        'lang.title': 'Langue',
        'lang.note': 'La première visite suit la région de votre IP. Votre choix est ensuite enregistré sur ce téléphone.',
        'lang.search': 'Rechercher une langue',
        'theme.toDark': 'Mode sombre',
        'theme.toLight': 'Mode clair',
        'nav.discover': 'Découvrir',
        'nav.encounters': 'Rencontres',
        'nav.chats': 'Messages',
        'nav.likes': 'J’aime',
        'nav.profile': 'Profil',
        'seg.everyone': 'Tous',
        'seg.forYou': 'Pour vous',
        'disc.guide': 'Tous affiche le groupe filtré. Pour vous privilégie les profils vérifiés et proches. Les filtres valent aussi pour Rencontres.',
        'disc.count': '{n} personnes',
        'disc.empty': 'Personne ne correspond à ces filtres.',
        'disc.reset': 'Réinitialiser',
        'chip.gender': 'Genre',
        'chip.age': 'Âge',
        'chip.distance': 'Distance',
        'chip.verified': 'Photo vérifiée',
        'filter.title': 'Filtres',
        'filter.gender': 'Genre',
        'filter.all': 'Tous',
        'filter.f': 'Femmes',
        'filter.m': 'Hommes',
        'filter.age': 'Âge',
        'filter.distance': 'Distance maximale',
        'filter.verified': 'Vérification photo',
        'filter.verifiedHelp': 'Uniquement les profils dont la photo a été contrôlée.',
        'filter.apply': 'Appliquer',
        'filter.reset': 'Réinitialiser',
        'filter.close': 'Fermer',
        'verified': 'Vérifié',
        'nearby': 'Proche',
        'km': '{n} km',
        'mi': '{n} mi',
        'open': 'Voir le profil',
        'like': 'J’aime',
        'pass': 'Passer',
        'undo': 'Annuler',
        'enc.guide': 'Glissez à droite ou touchez le cœur pour aimer. À gauche ou la croix pour passer. Si la personne vous aime déjà, c’est un match.',
        'enc.empty': 'Vous avez vu tout le monde dans ce filtre.',
        'enc.again': 'Revoir',
        'enc.hint': 'Droite j’aime · Gauche passer',
        'stamp.like': 'J’AIME',
        'stamp.pass': 'PASSER',
        'toast.like': 'Vous aimez {name}',
        'toast.pass': 'Vous avez passé {name}',
        'toast.undo': 'Dernier geste annulé',
        'toast.sent': 'Message envoyé',
        'toast.boost': 'Aperçu : mise en avant 30 minutes dans ce guide.',
        'toast.credits': 'Crédits insuffisants',
        'toast.premium': 'L’aperçu Premium est actif sur cet appareil.',
        'match.title': 'C’est un match',
        'match.body': 'Vous et {name} vous êtes choisis. Dites bonjour ou continuez.',
        'match.hello': 'Dire bonjour',
        'match.keep': 'Continuer',
        'likes.guide': 'Les nouveaux j’aime viennent de personnes qui vous ont choisi. Un match ouvre les messages, la voix et la vidéo.',
        'likes.new': 'Nouveaux j’aime',
        'likes.matches': 'Matchs',
        'likes.emptyNew': 'Pas de nouveau j’aime.',
        'likes.emptyMatch': 'Les matchs des Rencontres arrivent ici.',
        'likes.back': 'Aimer aussi',
        'likes.liked': 'Aimé',
        'chats.guide': 'Les matchs restent dans cette boîte. Voix et vidéo sont un aperçu : le micro et la caméra restent fermés.',
        'chats.matches': 'Matchs',
        'chats.empty': 'Faites un match pour commencer à écrire.',
        'chats.requests': 'Demandes',
        'chats.requestsNote': 'Elles restent ici tant que seules les personnes aimées peuvent écrire.',
        'chats.preview': 'Aperçu d’appel',
        'chats.placeholder': 'Message',
        'chats.send': 'Envoyer',
        'quick.hello': 'Bonjour',
        'quick.week': 'Un café cette semaine ?',
        'call.voice': 'Voix',
        'call.video': 'Vidéo',
        'call.voiceTitle': 'Appel vocal',
        'call.videoTitle': 'Appel vidéo',
        'call.preview': 'Aperçu · appareils fermés',
        'call.mute': 'Muet',
        'call.speaker': 'Haut-parleur',
        'call.cam': 'Caméra',
        'call.end': 'Raccrocher',
        'call.muted': 'Muet',
        'call.live': 'Connecté · aperçu',
        'profile.guide': 'Sécurité, crédits et Premium sont dans le profil. Aucun paiement réel ici.',
        'profile.you': 'Vous',
        'profile.member': 'Membre du guide',
        'profile.safety': 'Sécurité',
        'profile.control': 'Contrôlez votre expérience',
        'profile.controlDesc': 'Seules les personnes que vous aimez peuvent vous écrire. Les autres attendent dans les demandes.',
        'profile.verify': 'Vérification photo',
        'profile.verifyDesc': 'Le badge signifie que le portrait correspond à un contrôle en direct. Ce guide ne scanne pas votre visage.',
        'profile.learn': 'Comment ça marche',
        'profile.premium': 'Premium',
        'profile.credits': 'Crédits',
        'profile.balance': '{n} crédits',
        'profile.boost': 'Boost',
        'profile.boostDesc': 'Dépensez 5 crédits pour prévisualiser 30 minutes de mise en avant.',
        'profile.use': 'Utiliser 5 crédits',
        'profile.previewOn': 'Voir Premium',
        'profile.premiumOn': 'Aperçu Premium actif',
        'premium.lead': 'Une offre calme pour plus de contrôle. Aperçu uniquement, sans paiement.',
        'premium.p1': 'Filtres enregistrés sur ce téléphone',
        'premium.p2': 'J’aime et matchs dans des boîtes séparées',
        'premium.p3': '40 crédits ajoutés dans cet aperçu',
        'premium.p4': 'Raccourcis voix et vidéo sur les matchs',
        'premium.cta': 'Activer l’aperçu',
        'premium.done': 'Aperçu actif',
        'credits.lead': 'Les crédits servent aux mises en avant. Ce guide ne dépense que des crédits de démonstration.',
        'verify.lead': 'La vérification compare une pose en direct au portrait. Les profils validés portent un badge dans Découvrir, Rencontres et les messages.',
        'help.title': 'Centre d’aide',
        'privacy.title': 'Confidentialité',
        'safety.title': 'Sécurité',
        'faq.1q': 'Quelle différence entre Tous et Pour vous ?',
        'faq.1a': 'Tous est le groupe dans vos filtres. Pour vous le resserre vers les profils vérifiés et proches.',
        'faq.2q': 'Quand un j’aime devient-il un match ?',
        'faq.2a': 'Quand les deux personnes s’aiment. Le match ouvre les messages et les aperçus voix et vidéo.',
        'faq.3q': 'Qui peut m’écrire ?',
        'faq.3a': 'Avec Contrôlez votre expérience, seulement les personnes aimées. Sinon, les demandes apparaissent.',
        'faq.4q': 'Cette page encaisse-t-elle ou ouvre-t-elle la caméra ?',
        'faq.4a': 'Non. Premium, crédits, appels et vérification sont une démonstration. La langue utilise une requête IP publique dans le navigateur.',
        'privacy.body': 'Le guide fonctionne sur ce téléphone. Une requête IP publique peut lire le pays et la ville uniquement pour proposer une langue et une région. Votre choix de langue reste en local. Les profils, messages et crédits d’exemple sont fictifs.',
        'safety.body': 'Aimez les personnes dont vous voulez des messages. Laissez le contrôle activé pour n’entendre qu’elles. Les boutons vidéo et voix n’ouvrent ni caméra ni micro. N’envoyez pas d’argent ni de codes à quelqu’un que vous n’avez pas rencontré.',
        'footer.copy': '© 2026 Guide Vionai',
        'footer.safety': 'Sécurité',
        'footer.privacy': 'Confidentialité',
        'footer.help': 'Aide',
        'footer.note': 'Guide mobile original d’un produit social mondial. Profils d’exemple fictifs.',
        'job.amara': 'Photographe',
        'job.leo': 'Architecte',
        'job.hana': 'Designeuse produit',
        'job.noah': 'Musicien',
        'job.sofia': 'Cheffe',
        'job.jonah': 'Auteur',
        'job.maya': 'Céramiste',
        'job.elias': 'Chercheur',
        'bio.amara': 'Fait des portraits calmes et marche après le travail.',
        'bio.leo': 'Conçoit des maisons fraîches en été.',
        'bio.hana': 'Dessine des apps le jour et cuisine pour ses amis le soir.',
        'bio.noah': 'Joue du piano dans de petites salles et écoute beaucoup.',
        'bio.sofia': 'Suit les menus de saison et les marchés du dimanche.',
        'bio.jonah': 'Écrit de courts essais et lit dans le bus.',
        'bio.maya': 'Fait des bols que l’on utilise vraiment.',
        'bio.elias': 'Étudie les villes, puis s’y perd exprès.',
        'm.leo.1': 'Votre note sur la galerie m’a fait sourire.',
        'm.leo.2': 'L’aile au bord de l’eau est la plus calme.',
        'm.leo.3': 'Gardez-moi un samedi si vous pouvez.',
        'hello.tpl': 'Bonjour {name}, ravi de vous saluer ici.',
        'reply.hello': '{name}, salut. Contente de te lire.',
        'reply.coffee': '{name}, oui pour un café cette semaine. Le soir me va mieux.',
        'reply.ask': '{name}, je suis {job} à {city}.',
        'reply.chat': '{name}, c’est noté.',
        'sample': 'Profil d’exemple'
      },
      de: {
        'guide': 'Produkthandbuch',
        'locating': 'Region wird gesucht…',
        'locOff': 'Region nicht verfügbar',
        'lang.auto': 'Sprache nach deiner Region gesetzt. Du kannst sie jederzeit ändern.',
        'lang.title': 'Sprache',
        'lang.note': 'Der erste Besuch nutzt die Region deiner IP. Deine Wahl bleibt auf diesem Telefon gespeichert.',
        'lang.search': 'Sprache suchen',
        'theme.toDark': 'Dunkelmodus',
        'theme.toLight': 'Hellmodus',
        'nav.discover': 'Entdecken',
        'nav.encounters': 'Treffen',
        'nav.chats': 'Chats',
        'nav.likes': 'Likes',
        'nav.profile': 'Profil',
        'seg.everyone': 'Alle',
        'seg.forYou': 'Für dich',
        'disc.guide': 'Alle zeigt die gefilterte Liste. Für dich bevorzugt verifizierte Profile in der Nähe. Filter gelten auch für Treffen.',
        'disc.count': '{n} Personen',
        'disc.empty': 'Niemand passt zu diesen Filtern.',
        'disc.reset': 'Filter zurücksetzen',
        'chip.gender': 'Geschlecht',
        'chip.age': 'Alter',
        'chip.distance': 'Distanz',
        'chip.verified': 'Foto geprüft',
        'filter.title': 'Filter',
        'filter.gender': 'Geschlecht',
        'filter.all': 'Alle',
        'filter.f': 'Frauen',
        'filter.m': 'Männer',
        'filter.age': 'Alter',
        'filter.distance': 'Maximale Distanz',
        'filter.verified': 'Fotoverifizierung',
        'filter.verifiedHelp': 'Nur Profile mit abgeschlossener Fotoprüfung.',
        'filter.apply': 'Anwenden',
        'filter.reset': 'Zurücksetzen',
        'filter.close': 'Schließen',
        'verified': 'Verifiziert',
        'nearby': 'In der Nähe',
        'km': '{n} km',
        'mi': '{n} mi',
        'open': 'Profil ansehen',
        'like': 'Like',
        'pass': 'Weiter',
        'undo': 'Rückgängig',
        'enc.guide': 'Nach rechts wischen oder das Herz tippen heißt Like. Nach links oder das X heißt weiter. Wenn die Person dich schon gelikt hat, ist es ein Match.',
        'enc.empty': 'Du hast alle Personen in diesem Filter gesehen.',
        'enc.again': 'Erneut ansehen',
        'enc.hint': 'Rechts Like · Links weiter',
        'stamp.like': 'LIKE',
        'stamp.pass': 'WEITER',
        'toast.like': '{name} gelikt',
        'toast.pass': '{name} übersprungen',
        'toast.undo': 'Letzte Geste zurückgenommen',
        'toast.sent': 'Nachricht gesendet',
        'toast.boost': 'Vorschau: 30 Minuten hervorgehoben in diesem Guide.',
        'toast.credits': 'Zu wenig Credits',
        'toast.premium': 'Premium-Vorschau ist auf diesem Gerät an.',
        'match.title': 'Es ist ein Match',
        'match.body': 'Du und {name} mögt euch. Sag hallo oder geh weiter.',
        'match.hello': 'Hallo sagen',
        'match.keep': 'Weiter',
        'likes.guide': 'Neue Likes kommen von Menschen, die dich gelikt haben. Ein Match öffnet Chat sowie Sprach- und Video-Vorschau.',
        'likes.new': 'Neue Likes',
        'likes.matches': 'Matches',
        'likes.emptyNew': 'Gerade keine neuen Likes.',
        'likes.emptyMatch': 'Matches aus Treffen erscheinen hier.',
        'likes.back': 'Zurückliken',
        'likes.liked': 'Gelikt',
        'chats.guide': 'Matches bleiben in diesem Posteingang. Sprache und Video sind eine Vorschau und öffnen Mikrofon oder Kamera nicht.',
        'chats.matches': 'Matches',
        'chats.empty': 'Mach ein Match, um zu schreiben.',
        'chats.requests': 'Anfragen',
        'chats.requestsNote': 'Liegen hier, solange nur Menschen schreiben dürfen, die du gelikt hast.',
        'chats.preview': 'Anrufvorschau',
        'chats.placeholder': 'Nachricht',
        'chats.send': 'Senden',
        'quick.hello': 'Hallo',
        'quick.week': 'Diese Woche einen Kaffee?',
        'call.voice': 'Sprache',
        'call.video': 'Video',
        'call.voiceTitle': 'Sprachanruf',
        'call.videoTitle': 'Videoanruf',
        'call.preview': 'Guide-Vorschau · Geräte bleiben zu',
        'call.mute': 'Stumm',
        'call.speaker': 'Lautsprecher',
        'call.cam': 'Kamera',
        'call.end': 'Beenden',
        'call.muted': 'Stumm',
        'call.live': 'Verbunden · Vorschau',
        'profile.guide': 'Sicherheit, Credits und Premium liegen im Profil. Hier wird keine Karte belastet.',
        'profile.you': 'Du',
        'profile.member': 'Guide-Mitglied',
        'profile.safety': 'Sicherheit',
        'profile.control': 'Steuere dein Erlebnis',
        'profile.controlDesc': 'Nur Menschen, die du gelikt hast, können schreiben. Andere warten unter Anfragen.',
        'profile.verify': 'Fotoverifizierung',
        'profile.verifyDesc': 'Das Abzeichen heißt: Porträt und Live-Check stimmen überein. Dieser Guide scannt dein Gesicht nicht.',
        'profile.learn': 'So funktioniert es',
        'profile.premium': 'Premium',
        'profile.credits': 'Credits',
        'profile.balance': '{n} Credits',
        'profile.boost': 'Boost',
        'profile.boostDesc': 'Gib 5 Credits aus und sieh 30 Minuten Hervorhebung in der Vorschau.',
        'profile.use': '5 Credits nutzen',
        'profile.previewOn': 'Premium ansehen',
        'profile.premiumOn': 'Premium-Vorschau an',
        'premium.lead': 'Ein ruhiges Upgrade für mehr Kontrolle. Nur eine Vorschau, ohne Kasse.',
        'premium.p1': 'Filter auf diesem Telefon gespeichert',
        'premium.p2': 'Likes und Matches getrennt',
        'premium.p3': '40 Credits in dieser Vorschau',
        'premium.p4': 'Sprach- und Video-Kürzel bei Matches',
        'premium.cta': 'Vorschau einschalten',
        'premium.done': 'Vorschau aktiv',
        'credits.lead': 'Credits sind das Guthaben für optionale Hervorhebungen. Dieser Guide gibt nur Spiel-Credits aus.',
        'verify.lead': 'Die Fotoverifizierung vergleicht eine Live-Pose mit dem Porträt. Verifizierte Profile tragen ein Abzeichen in Entdecken, Treffen und Chats.',
        'help.title': 'Hilfe',
        'privacy.title': 'Privatsphäre',
        'safety.title': 'Sicherheit',
        'faq.1q': 'Was unterscheidet Alle und Für dich?',
        'faq.1a': 'Alle ist die Liste in deinen Filtern. Für dich engt sie auf verifizierte und nahe Profile ein.',
        'faq.2q': 'Wann wird ein Like zum Match?',
        'faq.2a': 'Wenn beide sich liken. Ein Match öffnet Chat sowie Sprach- und Video-Vorschau.',
        'faq.3q': 'Wer kann mir schreiben?',
        'faq.3a': 'Mit Steuere dein Erlebnis nur Menschen, die du gelikt hast. Sonst siehst du Anfragen.',
        'faq.4q': 'Nimmt diese Seite Zahlung oder Kamera auf?',
        'faq.4a': 'Nein. Premium, Credits, Anrufe und Verifizierung sind ein Rundgang. Die Sprache nutzt eine öffentliche IP-Abfrage im Browser.',
        'privacy.body': 'Der Guide läuft auf diesem Telefon. Eine öffentliche IP-Abfrage darf Land und Stadt nur lesen, um Sprache und Region vorzuschlagen. Deine Sprachwahl bleibt lokal. Beispielprofile, Chats und Credits sind erfunden und werden nicht an einen Server gesendet.',
        'safety.body': 'Like Menschen, von denen du hören möchtest. Lass die Steuerung an, wenn nur diese schreiben sollen. Video- und Sprachbuttons öffnen Kamera und Mikrofon nicht. Schick kein Geld und keine Codes an jemanden, den du nicht getroffen hast.',
        'footer.copy': '© 2026 Vionai Guide',
        'footer.safety': 'Sicherheit',
        'footer.privacy': 'Privatsphäre',
        'footer.help': 'Hilfe',
        'footer.note': 'Ein originales mobiles Handbuch für ein globales soziales Produkt. Beispielprofile sind erfunden.',
        'job.amara': 'Fotografin',
        'job.leo': 'Architekt',
        'job.hana': 'Produktdesignerin',
        'job.noah': 'Musiker',
        'job.sofia': 'Köchin',
        'job.jonah': 'Autor',
        'job.maya': 'Keramikerin',
        'job.elias': 'Forscher',
        'bio.amara': 'Macht ruhige Porträts und geht nach der Arbeit spazieren.',
        'bio.leo': 'Entwirft Häuser, die im Sommer kühl bleiben.',
        'bio.hana': 'Zeichnet tags Apps und kocht abends für Freunde.',
        'bio.noah': 'Spielt Klavier in kleinen Räumen und hört mehr, als er redet.',
        'bio.sofia': 'Folgt saisonalen Menüs und Sonntagsmärkten.',
        'bio.jonah': 'Schreibt kurze Essays und liest im Bus.',
        'bio.maya': 'Macht Schalen, die wirklich benutzt werden.',
        'bio.elias': 'Erforscht Städte und verläuft sich absichtlich in ihnen.',
        'm.leo.1': 'Deine Notiz zur Galerie hat mich lächeln lassen.',
        'm.leo.2': 'Der Flügel am Fluss ist der ruhigste.',
        'm.leo.3': 'Halt mir einen Samstag frei, wenn du kannst.',
        'hello.tpl': 'Hallo {name}, schön, dich hier zu treffen.',
        'reply.hello': '{name}, hey. Schön, von dir zu hören.',
        'reply.coffee': '{name}, Kaffee diese Woche passt. Abends ist besser.',
        'reply.ask': '{name}, ich bin {job} in {city}.',
        'reply.chat': '{name}, habe ich gelesen.',
        'sample': 'Beispielprofil'
      },
      pt: {
        'guide': 'Guia do produto',
        'locating': 'A localizar a região…',
        'locOff': 'Região indisponível',
        'lang.auto': 'Idioma definido pela sua região. Pode mudá-lo quando quiser.',
        'lang.title': 'Idioma',
        'lang.note': 'A primeira visita usa a região do seu IP. Se mudar, a escolha fica neste telemóvel.',
        'lang.search': 'Pesquisar idioma',
        'theme.toDark': 'Modo escuro',
        'theme.toLight': 'Modo claro',
        'nav.discover': 'Descobrir',
        'nav.encounters': 'Encontros',
        'nav.chats': 'Conversas',
        'nav.likes': 'Gostos',
        'nav.profile': 'Perfil',
        'seg.everyone': 'Todos',
        'seg.forYou': 'Para si',
        'disc.guide': 'Todos mostra o grupo filtrado. Para si favorece perfis verificados e próximos. Os filtros também valem em Encontros.',
        'disc.count': '{n} pessoas',
        'disc.empty': 'Ninguém corresponde a estes filtros.',
        'disc.reset': 'Repor filtros',
        'chip.gender': 'Género',
        'chip.age': 'Idade',
        'chip.distance': 'Distância',
        'chip.verified': 'Foto verificada',
        'filter.title': 'Filtros',
        'filter.gender': 'Género',
        'filter.all': 'Todos',
        'filter.f': 'Mulheres',
        'filter.m': 'Homens',
        'filter.age': 'Idade',
        'filter.distance': 'Distância máxima',
        'filter.verified': 'Verificação de foto',
        'filter.verifiedHelp': 'Apenas perfis com verificação de foto concluída.',
        'filter.apply': 'Aplicar',
        'filter.reset': 'Repor',
        'filter.close': 'Fechar',
        'verified': 'Verificado',
        'nearby': 'Perto',
        'km': '{n} km',
        'mi': '{n} mi',
        'open': 'Ver perfil',
        'like': 'Gostar',
        'pass': 'Passar',
        'undo': 'Anular',
        'enc.guide': 'Deslize para a direita ou toque no coração para gostar. Para a esquerda ou no X para passar. Se a pessoa já gostou de si, é uma correspondência.',
        'enc.empty': 'Já viu toda a gente neste filtro.',
        'enc.again': 'Ver outra vez',
        'enc.hint': 'Direita gostar · Esquerda passar',
        'stamp.like': 'GOSTO',
        'stamp.pass': 'PASSAR',
        'toast.like': 'Gostou de {name}',
        'toast.pass': 'Passou {name}',
        'toast.undo': 'Último gesto anulado',
        'toast.sent': 'Mensagem enviada',
        'toast.boost': 'Pré-visualização: destaque de 30 minutos neste guia.',
        'toast.credits': 'Créditos insuficientes',
        'toast.premium': 'A pré-visualização Premium está ativa neste dispositivo.',
        'match.title': 'Há correspondência',
        'match.body': 'Você e {name} gostaram um do outro. Diga olá ou continue.',
        'match.hello': 'Dizer olá',
        'match.keep': 'Continuar',
        'likes.guide': 'Novos gostos são de quem gostou de si. Uma correspondência abre conversa e as pré-visualizações de voz e vídeo.',
        'likes.new': 'Novos gostos',
        'likes.matches': 'Correspondências',
        'likes.emptyNew': 'Sem gostos novos.',
        'likes.emptyMatch': 'As correspondências de Encontros aparecem aqui.',
        'likes.back': 'Gostar também',
        'likes.liked': 'Gostou',
        'chats.guide': 'As correspondências ficam nesta caixa. Voz e vídeo são uma pré-visualização: o guia não abre microfone nem câmara.',
        'chats.matches': 'Correspondências',
        'chats.empty': 'Faça uma correspondência para conversar.',
        'chats.requests': 'Pedidos',
        'chats.requestsNote': 'Ficam aqui enquanto só pessoas de que gosta podem escrever.',
        'chats.preview': 'Pré-visualização',
        'chats.placeholder': 'Mensagem',
        'chats.send': 'Enviar',
        'quick.hello': 'Olá',
        'quick.week': 'Um café esta semana?',
        'call.voice': 'Voz',
        'call.video': 'Vídeo',
        'call.voiceTitle': 'Chamada de voz',
        'call.videoTitle': 'Chamada de vídeo',
        'call.preview': 'Pré-visualização · dispositivos fechados',
        'call.mute': 'Silêncio',
        'call.speaker': 'Altifalante',
        'call.cam': 'Câmara',
        'call.end': 'Terminar',
        'call.muted': 'Em silêncio',
        'call.live': 'Ligada · pré-visualização',
        'profile.guide': 'Segurança, créditos e Premium ficam no perfil. Esta página não cobra cartões.',
        'profile.you': 'Você',
        'profile.member': 'Membro do guia',
        'profile.safety': 'Segurança',
        'profile.control': 'Controle a sua experiência',
        'profile.controlDesc': 'Só pessoas de que gosta podem escrever. As outras ficam em pedidos.',
        'profile.verify': 'Verificação de foto',
        'profile.verifyDesc': 'O selo indica que o retrato corresponde a uma verificação ao vivo. Este guia não lê o seu rosto.',
        'profile.learn': 'Como funciona',
        'profile.premium': 'Premium',
        'profile.credits': 'Créditos',
        'profile.balance': '{n} créditos',
        'profile.boost': 'Destaque',
        'profile.boostDesc': 'Gaste 5 créditos para pré-visualizar 30 minutos de destaque.',
        'profile.use': 'Usar 5 créditos',
        'profile.previewOn': 'Ver Premium',
        'profile.premiumOn': 'Pré-visualização ativa',
        'premium.lead': 'Uma melhoria sóbria para quem quer mais controlo. Só pré-visualização, sem pagamento.',
        'premium.p1': 'Filtros guardados neste telemóvel',
        'premium.p2': 'Gostos e correspondências em listas separadas',
        'premium.p3': '40 créditos nesta pré-visualização',
        'premium.p4': 'Atalhos de voz e vídeo nas correspondências',
        'premium.cta': 'Ativar pré-visualização',
        'premium.done': 'Pré-visualização ativa',
        'credits.lead': 'Os créditos servem para destaques opcionais. Este guia só gasta créditos de demonstração.',
        'verify.lead': 'A verificação compara um gesto ao vivo com o retrato. Perfis verificados mostram selo em Descobrir, Encontros e conversas.',
        'help.title': 'Centro de ajuda',
        'privacy.title': 'Privacidade',
        'safety.title': 'Segurança',
        'faq.1q': 'Qual é a diferença entre Todos e Para si?',
        'faq.1a': 'Todos é o grupo dentro dos filtros. Para si reduz esse grupo a perfis verificados e próximos.',
        'faq.2q': 'Quando é que um gosto vira correspondência?',
        'faq.2a': 'Quando as duas pessoas gostam. A correspondência abre a conversa e as pré-visualizações de voz e vídeo.',
        'faq.3q': 'Quem me pode escrever?',
        'faq.3a': 'Com Controle a sua experiência, só pessoas de que gosta. Se desligar, vê os pedidos.',
        'faq.4q': 'Esta página cobra ou abre a câmara?',
        'faq.4a': 'Não. Premium, créditos, chamadas e verificação são um percurso. O idioma usa uma consulta pública de IP no navegador.',
        'privacy.body': 'O guia corre neste telemóvel. Uma consulta pública de IP pode ler país e cidade apenas para sugerir idioma e região. A língua escolhida fica no armazenamento local. Perfis, conversas e créditos de exemplo são fictícios e não são enviados a um servidor.',
        'safety.body': 'Goste de quem quer ouvir. Mantenha o controlo ligado se só essas pessoas devem escrever. Os botões de vídeo e voz não abrem câmara nem microfone. Não envie dinheiro nem códigos a alguém que não conheceu.',
        'footer.copy': '© 2026 Guia Vionai',
        'footer.safety': 'Segurança',
        'footer.privacy': 'Privacidade',
        'footer.help': 'Ajuda',
        'footer.note': 'Guia móvel original de um produto social global. Os perfis de exemplo são fictícios.',
        'job.amara': 'Fotógrafa',
        'job.leo': 'Arquiteto',
        'job.hana': 'Designer de produto',
        'job.noah': 'Músico',
        'job.sofia': 'Chefe de cozinha',
        'job.jonah': 'Escritor',
        'job.maya': 'Ceramista',
        'job.elias': 'Investigador',
        'bio.amara': 'Faz retratos calmos e caminha depois do trabalho.',
        'bio.leo': 'Desenha casas frescas no verão.',
        'bio.hana': 'Desenha apps de dia e cozinha para amigos à noite.',
        'bio.noah': 'Toca piano em salas pequenas e ouve mais do que fala.',
        'bio.sofia': 'Segue menus da época e mercados de domingo.',
        'bio.jonah': 'Escreve ensaios curtos e lê no autocarro.',
        'bio.maya': 'Faz tigelas que as pessoas usam mesmo.',
        'bio.elias': 'Estuda cidades e depois perde-se nelas de propósito.',
        'm.leo.1': 'A sua nota sobre a galeria fez-me sorrir.',
        'm.leo.2': 'A ala do rio é a mais calma.',
        'm.leo.3': 'Guarde um sábado se puder.',
        'hello.tpl': 'Olá {name}, prazer em encontrar-te aqui.',
        'reply.hello': '{name}, oi. Bom ver-te.',
        'reply.coffee': '{name}, café esta semana pode ser. À noite é melhor.',
        'reply.ask': '{name}, trabalho como {job} em {city}.',
        'reply.chat': '{name}, já li.',
        'sample': 'Perfil de exemplo'
      },
      ja: {
        'guide': '操作ガイド',
        'locating': '地域を確認しています…',
        'locOff': '地域を取得できません',
        'lang.auto': '地域に合わせて言語を切り替えました。いつでも変更できます。',
        'lang.title': '言語',
        'lang.note': '初回は IP の地域から言語を選びます。変更すると、この端末に保存されます。',
        'lang.search': '言語を検索',
        'theme.toDark': 'ダーク',
        'theme.toLight': 'ライト',
        'nav.discover': '発見',
        'nav.encounters': '出会い',
        'nav.chats': 'チャット',
        'nav.likes': 'いいね',
        'nav.profile': 'プロフィール',
        'seg.everyone': 'すべて',
        'seg.forYou': 'おすすめ',
        'disc.guide': '「すべて」は絞り込み後の一覧です。「おすすめ」は認証済みで距離が近い人を優先します。絞り込みは出会いにも適用されます。',
        'disc.count': '{n} 人',
        'disc.empty': '条件に合う人はいません。',
        'disc.reset': '絞り込みをリセット',
        'chip.gender': '性別',
        'chip.age': '年齢',
        'chip.distance': '距離',
        'chip.verified': '写真認証',
        'filter.title': '絞り込み',
        'filter.gender': '性別',
        'filter.all': 'すべて',
        'filter.f': '女性',
        'filter.m': '男性',
        'filter.age': '年齢',
        'filter.distance': '最大距離',
        'filter.verified': '写真認証',
        'filter.verifiedHelp': '写真確認が済んだプロフィールだけを表示します。',
        'filter.apply': '適用',
        'filter.reset': 'リセット',
        'filter.close': '閉じる',
        'verified': '認証済み',
        'nearby': '近く',
        'km': '{n} km',
        'mi': '{n} mi',
        'open': 'プロフィールを見る',
        'like': 'いいね',
        'pass': 'スキップ',
        'undo': '取り消す',
        'enc.guide': '右にスワイプ、またはハートで「いいね」。左、または X でスキップ。相手もあなたにいいねしているとマッチします。',
        'enc.empty': 'この条件の人は見終わりました。',
        'enc.again': 'もう一度見る',
        'enc.hint': '右でいいね · 左でスキップ',
        'stamp.like': 'いいね',
        'stamp.pass': 'スキップ',
        'toast.like': '{name} にいいねしました',
        'toast.pass': '{name} をスキップしました',
        'toast.undo': '直前のスワイプを取り消しました',
        'toast.sent': '送信しました',
        'toast.boost': 'プレビュー：このガイドで 30 分ハイライトします。',
        'toast.credits': 'クレジットが不足しています',
        'toast.premium': 'この端末でプレミアムのプレビューをオンにしました。',
        'match.title': 'マッチしました',
        'match.body': 'あなたと {name} がお互いにいいねしました。挨拶するか、続けて閲覧できます。',
        'match.hello': '挨拶する',
        'match.keep': '続ける',
        'likes.guide': '新しいいいねは、あなたを選んだ人です。マッチするとメッセージと、音声・ビデオのプレビューが開きます。',
        'likes.new': '新しいいいね',
        'likes.matches': 'マッチ',
        'likes.emptyNew': '新しいいいねはありません。',
        'likes.emptyMatch': '出会いでのマッチがここに並びます。',
        'likes.back': 'いいねを返す',
        'likes.liked': 'いいね済み',
        'chats.guide': 'マッチはこの受信箱に残ります。音声とビデオはプレビューで、マイクとカメラは開きません。',
        'chats.matches': 'マッチ',
        'chats.empty': 'マッチするとチャットを始められます。',
        'chats.requests': 'メッセージリクエスト',
        'chats.requestsNote': '「いいねした人だけ」がオンのあいだ、他のメッセージはここに留まります。',
        'chats.preview': '通話プレビュー',
        'chats.placeholder': 'メッセージ',
        'chats.send': '送信',
        'quick.hello': 'こんにちは',
        'quick.week': '今週、コーヒーでもどうですか？',
        'call.voice': '音声',
        'call.video': 'ビデオ',
        'call.voiceTitle': '音声通話',
        'call.videoTitle': 'ビデオ通話',
        'call.preview': 'ガイドのプレビュー · 端末は開きません',
        'call.mute': 'ミュート',
        'call.speaker': 'スピーカー',
        'call.cam': 'カメラ',
        'call.end': '終了',
        'call.muted': 'ミュート中',
        'call.live': '接続中 · プレビュー',
        'profile.guide': '安全、クレジット、プレミアムはプロフィールにあります。このページでは決済しません。',
        'profile.you': 'あなた',
        'profile.member': 'ガイドメンバー',
        'profile.safety': '安全性',
        'profile.control': '体験を自分で管理',
        'profile.controlDesc': 'いいねした人だけがメッセージを送れます。ほかはリクエストに残ります。',
        'profile.verify': '写真認証',
        'profile.verifyDesc': 'バッジは肖像とライブ確認が一致した印です。このガイドは顔をスキャンしません。',
        'profile.learn': '仕組みを見る',
        'profile.premium': 'プレミアム',
        'profile.credits': 'クレジット',
        'profile.balance': '{n} クレジット',
        'profile.boost': 'ブースト',
        'profile.boostDesc': '5 クレジットで、30 分のハイライトをプレビューします。',
        'profile.use': '5 クレジットを使う',
        'profile.previewOn': 'プレミアムを見る',
        'profile.premiumOn': 'プレビュー中',
        'premium.lead': 'もっと自分で管理したい人向けの静かなアップグレード。決済のないプレビューです。',
        'premium.p1': '絞り込みをこの端末に保存',
        'premium.p2': 'いいねとマッチを分けて表示',
        'premium.p3': 'このプレビューで 40 クレジット追加',
        'premium.p4': 'マッチからの音声・ビデオへの導線',
        'premium.cta': 'プレビューをオン',
        'premium.done': 'プレビューは有効です',
        'credits.lead': 'クレジットは任意のハイライトに使う残高です。このガイドで使うのはデモ用だけです。',
        'verify.lead': '写真認証はライブのポーズと肖像を照合します。済んだ人には、発見・出会い・チャットでバッジが付きます。',
        'help.title': 'ヘルプセンター',
        'privacy.title': 'プライバシー',
        'safety.title': '安全性',
        'faq.1q': '「すべて」と「おすすめ」の違いは？',
        'faq.1a': 'すべては絞り込み内の一覧です。おすすめは認証済みか、距離が近い人に狭めます。',
        'faq.2q': 'いつマッチになりますか？',
        'faq.2a': '双方がいいねしたときです。マッチするとチャットと、音声・ビデオのプレビューが開きます。',
        'faq.3q': '誰がメッセージを送れますか？',
        'faq.3a': '体験の管理をオンにすると、いいねした人だけです。オフにするとリクエストが見えます。',
        'faq.4q': 'このページは決済やカメラを使いますか？',
        'faq.4a': '使いません。プレミアム、クレジット、通話、認証は操作説明です。言語はブラウザ内の公開 IP 参照で選びます。',
        'privacy.body': 'Vionai ガイドはこの端末で動きます。公開 IP の参照は、言語と地域名の提案のためだけに国と都市を読むことがあります。選んだ言語はローカルに保存されます。サンプルの人物、チャット、クレジットは架空で、サーバーには送りません。',
        'safety.body': 'メッセージを受け取りたい人だけにいいねしてください。その人だけにしたいときは管理をオンのままにします。このガイドのビデオと音声はカメラもマイクも開きません。会ったことのない人に送金や認証コードを送らないでください。',
        'footer.copy': '© 2026 Vionai ガイド',
        'footer.safety': '安全性',
        'footer.privacy': 'プライバシー',
        'footer.help': 'ヘルプ',
        'footer.note': 'グローバルなソーシャル製品の、独自のモバイルガイドです。サンプルは架空です。',
        'job.amara': '写真家',
        'job.leo': '建築家',
        'job.hana': 'プロダクトデザイナー',
        'job.noah': '音楽家',
        'job.sofia': 'シェフ',
        'job.jonah': '書き手',
        'job.maya': '陶芸家',
        'job.elias': '研究者',
        'bio.amara': '静かな肖像を撮り、仕事のあと散歩をします。',
        'bio.leo': '夏でも涼しい家を設計しています。',
        'bio.hana': '昼はアプリを描き、夜は友人に料理をふるまいます。',
        'bio.noah': '小さな部屋でピアノを弾き、話すより聴きます。',
        'bio.sofia': '旬のメニューと日曜の市を追いかけています。',
        'bio.jonah': '短いエッセイを書き、バスで本を読みます。',
        'bio.maya': '実際に使う器を作っています。',
        'bio.elias': '都市を研究し、わざと街で道に迷います。',
        'm.leo.1': 'ギャラリーのメモ、うれしかったです。',
        'm.leo.2': '川側の展示室がいちばん静かです。',
        'm.leo.3': 'よければ土曜を少し空けておいてください。',
        'hello.tpl': 'こんにちは {name} さん。ここで会えてうれしいです。',
        'reply.hello': '{name}、こんにちは。メッセージ見たよ。',
        'reply.coffee': '{name}、今週のコーヒー大丈夫。夜のほうがいい。',
        'reply.ask': '{name}、{city}で{job}をしてる。',
        'reply.chat': '{name}、読んだよ。',
        'sample': 'サンプル'
      },
      ko: {
        'guide': '이용 안내',
        'locating': '지역 확인 중…',
        'locOff': '지역을 가져오지 못했습니다',
        'lang.auto': '지역에 맞춰 언어를 바꿨습니다. 언제든 변경할 수 있습니다.',
        'lang.title': '언어',
        'lang.note': '첫 방문은 IP 지역으로 언어를 고릅니다. 직접 바꾸면 이 기기에 저장됩니다.',
        'lang.search': '언어 검색',
        'theme.toDark': '다크 모드',
        'theme.toLight': '라이트 모드',
        'nav.discover': '발견',
        'nav.encounters': '만남',
        'nav.chats': '채팅',
        'nav.likes': '좋아요',
        'nav.profile': '프로필',
        'seg.everyone': '전체',
        'seg.forYou': '추천',
        'disc.guide': '전체는 필터 안의 목록입니다. 추천은 인증되었고 가까운 사람을 먼저 보여 줍니다. 필터는 만남에도 적용됩니다.',
        'disc.count': '{n}명',
        'disc.empty': '조건에 맞는 사람이 없습니다.',
        'disc.reset': '필터 재설정',
        'chip.gender': '성별',
        'chip.age': '나이',
        'chip.distance': '거리',
        'chip.verified': '사진 인증',
        'filter.title': '필터',
        'filter.gender': '성별',
        'filter.all': '전체',
        'filter.f': '여성',
        'filter.m': '남성',
        'filter.age': '나이',
        'filter.distance': '최대 거리',
        'filter.verified': '사진 인증',
        'filter.verifiedHelp': '사진 확인을 마친 프로필만 봅니다.',
        'filter.apply': '적용',
        'filter.reset': '재설정',
        'filter.close': '닫기',
        'verified': '인증됨',
        'nearby': '근처',
        'km': '{n} km',
        'mi': '{n} mi',
        'open': '프로필 보기',
        'like': '좋아요',
        'pass': '넘기기',
        'undo': '실행 취소',
        'enc.guide': '오른쪽으로 밀거나 하트를 누르면 좋아요입니다. 왼쪽 또는 X 는 넘기기입니다. 상대도 좋아요를 눌렀다면 매치됩니다.',
        'enc.empty': '이 필터의 사람을 모두 보았습니다.',
        'enc.again': '다시 보기',
        'enc.hint': '오른쪽 좋아요 · 왼쪽 넘기기',
        'stamp.like': '좋아요',
        'stamp.pass': '넘김',
        'toast.like': '{name} 님을 좋아합니다',
        'toast.pass': '{name} 님을 넘겼습니다',
        'toast.undo': '마지막 스와이프를 취소했습니다',
        'toast.sent': '보냈습니다',
        'toast.boost': '미리보기: 이 안내에서 30분 동안 강조됩니다.',
        'toast.credits': '크레딧이 부족합니다',
        'toast.premium': '이 기기에서 프리미엄 미리보기를 켰습니다.',
        'match.title': '매치되었습니다',
        'match.body': '{name} 님과 서로 좋아합니다. 인사를 보내거나 계속 볼 수 있습니다.',
        'match.hello': '인사하기',
        'match.keep': '계속',
        'likes.guide': '새 좋아요는 나를 좋아한 사람입니다. 매치되면 메시지와 음성·영상 미리보기가 열립니다.',
        'likes.new': '새 좋아요',
        'likes.matches': '매치',
        'likes.emptyNew': '새 좋아요가 없습니다.',
        'likes.emptyMatch': '만남에서 이룬 매치가 여기에 표시됩니다.',
        'likes.back': '좋아요 답하기',
        'likes.liked': '좋아함',
        'chats.guide': '매치는 이 받은편지함에 남습니다. 음성과 영상은 미리보기이며 마이크와 카메라는 열리지 않습니다.',
        'chats.matches': '매치',
        'chats.empty': '매치한 뒤 대화를 시작할 수 있습니다.',
        'chats.requests': '메시지 요청',
        'chats.requestsNote': '내가 좋아한 사람만 받기가 켜져 있으면 다른 메시지는 여기에 남습니다.',
        'chats.preview': '통화 미리보기',
        'chats.placeholder': '메시지',
        'chats.send': '보내기',
        'quick.hello': '안녕하세요',
        'quick.week': '이번 주에 커피 한잔 어때요?',
        'call.voice': '음성',
        'call.video': '영상',
        'call.voiceTitle': '음성 통화',
        'call.videoTitle': '영상 통화',
        'call.preview': '안내 미리보기 · 기기는 열리지 않습니다',
        'call.mute': '음소거',
        'call.speaker': '스피커',
        'call.cam': '카메라',
        'call.end': '종료',
        'call.muted': '음소거됨',
        'call.live': '연결됨 · 미리보기',
        'profile.guide': '안전, 크레딧, 프리미엄은 프로필에 있습니다. 이 페이지는 결제를 받지 않습니다.',
        'profile.you': '나',
        'profile.member': '가이드 멤버',
        'profile.safety': '안전',
        'profile.control': '경험을 직접 관리',
        'profile.controlDesc': '내가 좋아한 사람만 메시지를 보낼 수 있습니다. 나머지는 요청에 남습니다.',
        'profile.verify': '사진 인증',
        'profile.verifyDesc': '배지는 초상과 실시간 확인이 일치한다는 표시입니다. 이 안내는 얼굴을 스캔하지 않습니다.',
        'profile.learn': '방식 보기',
        'profile.premium': '프리미엄',
        'profile.credits': '크레딧',
        'profile.balance': '{n} 크레딧',
        'profile.boost': '부스트',
        'profile.boostDesc': '크레딧 5개로 30분 강조를 미리 봅니다.',
        'profile.use': '5 크레딧 사용',
        'profile.previewOn': '프리미엄 미리보기',
        'profile.premiumOn': '미리보기 켜짐',
        'premium.lead': '더 직접 관리하고 싶은 사람을 위한 단정한 업그레이드. 결제 없는 미리보기입니다.',
        'premium.p1': '필터를 이 기기에 저장',
        'premium.p2': '좋아요와 매치를 따로 표시',
        'premium.p3': '이번 미리보기에서 크레딧 40 추가',
        'premium.p4': '매치에서 음성·영상으로 이어지기',
        'premium.cta': '미리보기 켜기',
        'premium.done': '미리보기가 켜져 있습니다',
        'credits.lead': '크레딧은 선택적 강조에 쓰는 잔액입니다. 이 안내에서 쓰는 것은 데모 크레딧뿐입니다.',
        'verify.lead': '사진 인증은 실시간 동작과 초상을 대조합니다. 완료한 사람은 발견, 만남, 채팅에 배지가 붙습니다.',
        'help.title': '도움말 센터',
        'privacy.title': '개인정보',
        'safety.title': '안전',
        'faq.1q': '전체와 추천은 어떻게 다른가요?',
        'faq.1a': '전체는 필터 안의 목록입니다. 추천은 인증되었거나 가까운 사람으로 좁힙니다.',
        'faq.2q': '언제 매치가 되나요?',
        'faq.2a': '서로 좋아요를 눌렀을 때입니다. 매치되면 채팅과 음성·영상 미리보기가 열립니다.',
        'faq.3q': '누가 메시지를 보낼 수 있나요?',
        'faq.3a': '경험 관리를 켜면 내가 좋아한 사람만 보낼 수 있습니다. 끄면 요청이 보입니다.',
        'faq.4q': '이 페이지는 결제하거나 카메라를 여나요?',
        'faq.4a': '아닙니다. 프리미엄, 크레딧, 통화, 인증은 안내입니다. 언어는 브라우저의 공개 IP 조회로 고릅니다.',
        'privacy.body': 'Vionai 안내는 이 기기에서 실행됩니다. 공개 IP 조회는 언어와 지역 이름을 제안하려고 국가와 도시만 읽을 수 있습니다. 직접 고른 언어는 로컬에 저장됩니다. 예시 인물, 대화, 크레딧은 가상의 것이며 서버로 보내지 않습니다.',
        'safety.body': '메시지를 받고 싶은 사람에게만 좋아요를 누르세요. 그 사람들만 쓰게 하려면 관리를 켜 두세요. 이 안내의 영상과 음성은 카메라와 마이크를 열지 않습니다. 만나지 않은 사람에게 돈이나 인증 코드를 보내지 마세요.',
        'footer.copy': '© 2026 Vionai 안내',
        'footer.safety': '안전',
        'footer.privacy': '개인정보',
        'footer.help': '도움말',
        'footer.note': '글로벌 소셜 제품을 위한 고유한 모바일 안내입니다. 예시 프로필은 가상입니다.',
        'job.amara': '사진가',
        'job.leo': '건축가',
        'job.hana': '프로덕트 디자이너',
        'job.noah': '음악가',
        'job.sofia': '셰프',
        'job.jonah': '작가',
        'job.maya': '도예가',
        'job.elias': '연구원',
        'bio.amara': '고요한 초상을 찍고, 일이 끝나면 걷습니다.',
        'bio.leo': '여름에도 시원한 집을 설계합니다.',
        'bio.hana': '낮에는 앱을 그리고 밤에는 친구에게 요리합니다.',
        'bio.noah': '작은 방에서 피아노를 치고, 말하기보다 듣습니다.',
        'bio.sofia': '제철 메뉴와 일요일 시장을 따라갑니다.',
        'bio.jonah': '짧은 글을 쓰고 버스에서 책을 읽습니다.',
        'bio.maya': '실제로 쓰이는 그릇을 만듭니다.',
        'bio.elias': '도시를 연구하고, 일부러 그 안에서 길을 잃습니다.',
        'm.leo.1': '갤러리 메모, 읽고 웃음이 났습니다.',
        'm.leo.2': '강변 전시실이 가장 조용합니다.',
        'm.leo.3': '가능하면 토요일을 조금 비워 두세요.',
        'hello.tpl': '안녕하세요 {name} 님, 여기서 만나 반갑습니다.',
        'reply.hello': '{name}, 안녕. 메시지 봤어.',
        'reply.coffee': '{name}, 이번 주 커피 괜찮아. 저녁이 더 좋아.',
        'reply.ask': '{name}, {city}에서 {job}로 일해.',
        'reply.chat': '{name}, 읽었어.',
        'sample': '예시 프로필'
      }
    };

    const TAGS = {
      portraits: { en: 'Portraits', zh: '人像', es: 'Retratos', fr: 'Portraits', de: 'Porträts', pt: 'Retratos', ja: '肖像', ko: '초상' },
      walks: { en: 'Long walks', zh: '散步', es: 'Paseos', fr: 'Promenades', de: 'Spaziergänge', pt: 'Caminhadas', ja: '散歩', ko: '산책' },
      design: { en: 'Design', zh: '设计', es: 'Diseño', fr: 'Design', de: 'Design', pt: 'Design', ja: 'デザイン', ko: '디자인' },
      cooking: { en: 'Cooking', zh: '做饭', es: 'Cocina', fr: 'Cuisine', de: 'Kochen', pt: 'Cozinha', ja: '料理', ko: '요리' },
      piano: { en: 'Piano', zh: '钢琴', es: 'Piano', fr: 'Piano', de: 'Klavier', pt: 'Piano', ja: 'ピアノ', ko: '피아노' },
      cities: { en: 'Cities', zh: '城市', es: 'Ciudades', fr: 'Villes', de: 'Städte', pt: 'Cidades', ja: '都市', ko: '도시' },
      markets: { en: 'Markets', zh: '市集', es: 'Mercados', fr: 'Marchés', de: 'Märkte', pt: 'Mercados', ja: '市場', ko: '시장' },
      books: { en: 'Books', zh: '读书', es: 'Libros', fr: 'Livres', de: 'Bücher', pt: 'Livros', ja: '読書', ko: '독서' },
      clay: { en: 'Clay', zh: '陶土', es: 'Cerámica', fr: 'Argile', de: 'Ton', pt: 'Cerâmica', ja: '陶芸', ko: '도예' },
      houses: { en: 'Houses', zh: '房子', es: 'Casas', fr: 'Maisons', de: 'Häuser', pt: 'Casas', ja: '家', ko: '집' }
    };

    function tag(id) {
      const row = TAGS[id];
      return row ? (row[state.lang] || row.en) : id;
    }

    const PEOPLE = [
      { id: 'emma', name: 'Emma Walsh', age: 31, gender: 'f', km: 4, rank: 1, verified: true, city: 'London', a: '#7C2D12', b: '#FDBA74', tags: ['cities', 'books'] },
      { id: 'alina', name: 'Alina Volkova', age: 24, gender: 'f', km: 18, rank: 2, verified: true, city: 'Moscow', a: '#9F1239', b: '#FECDD3', tags: ['houses', 'cities'] },
      { id: 'olena', name: 'Olena Kovalenko', age: 26, gender: 'f', km: 37, rank: 3, verified: true, city: 'Kyiv', a: '#9A3412', b: '#FDBA74', tags: ['books', 'cities'] },
      { id: 'darya', name: 'Darya Lis', age: 28, gender: 'f', km: 7, rank: 4, verified: true, city: 'Minsk', a: '#9D174D', b: '#FBCFE8', tags: ['design', 'books'] },
      { id: 'claire', name: 'Claire Dubois', age: 28, gender: 'f', km: 26, rank: 5, verified: true, city: 'Paris', a: '#9F1239', b: '#FB7185', tags: ['books', 'cities'] },
      { id: 'ayna', name: 'Ayna Berdiyeva', age: 25, gender: 'f', km: 44, rank: 6, verified: true, city: 'Ashgabat', a: '#B45309', b: '#FDE68A', tags: ['walks', 'cities'] },
      { id: 'madina', name: 'Madina Rahimova', age: 27, gender: 'f', km: 15, rank: 7, verified: true, city: 'Dushanbe', a: '#9F1239', b: '#FECDD3', tags: ['portraits', 'cities'] },
      { id: 'lina', name: 'Lina Berg', age: 35, gender: 'f', km: 32, rank: 8, verified: true, city: 'Stockholm', a: '#9F1239', b: '#F9A8D4', tags: ['walks', 'design'] },
      { id: 'sofia', name: 'Sofia Rossi', age: 30, gender: 'f', km: 9, rank: 9, verified: true, city: 'Milan', a: '#9A3412', b: '#FB923C', tags: ['markets', 'cooking'] },
      { id: 'elena', name: 'Elena Nowak', age: 29, gender: 'f', km: 21, rank: 10, verified: true, city: 'Warsaw', a: '#BE123C', b: '#F9A8D4', tags: ['books', 'cities'] },
      { id: 'maya', name: 'Maya Costa', age: 26, gender: 'f', km: 48, rank: 11, verified: true, city: 'Lisbon', a: '#B45309', b: '#FBBF24', tags: ['clay', 'markets'] },
      { id: 'nina', name: 'Nina Sokolova', age: 29, gender: 'f', km: 22, rank: 12, verified: true, city: 'St Petersburg', a: '#9D174D', b: '#FECDD3', tags: ['books', 'cities'] },
      { id: 'isla', name: 'Isla Bennett', age: 32, gender: 'f', km: 36, rank: 13, verified: true, city: 'New York', a: '#7C2D12', b: '#FED7AA', tags: ['cities', 'markets'] },
      { id: 'kateryna', name: 'Kateryna Bondar', age: 24, gender: 'f', km: 19, rank: 14, verified: true, city: 'Lviv', a: '#9A3412', b: '#FDE68A', tags: ['walks', 'books'] },
      { id: 'freya', name: 'Freya Lind', age: 34, gender: 'f', km: 43, rank: 15, verified: true, city: 'Oslo', a: '#9F1239', b: '#FECDD3', tags: ['walks', 'cities'] },
      { id: 'amelie', name: 'Amelie Laurent', age: 30, gender: 'f', km: 12, rank: 16, verified: true, city: 'Lyon', a: '#9F1239', b: '#FECDD3', tags: ['cooking', 'markets'] },
      { id: 'greta', name: 'Greta Huber', age: 32, gender: 'f', km: 27, rank: 17, verified: true, city: 'Vienna', a: '#9F1239', b: '#F9A8D4', tags: ['books', 'piano'] },
      { id: 'leyla', name: 'Leyla Annayeva', age: 23, gender: 'f', km: 49, rank: 18, verified: true, city: 'Turkmenabat', a: '#B45309', b: '#FDE68A', tags: ['walks', 'markets'] },
      { id: 'zarina', name: 'Zarina Karimova', age: 33, gender: 'f', km: 16, rank: 19, verified: true, city: 'Khujand', a: '#9F1239', b: '#FB7185', tags: ['portraits', 'books'] },
      { id: 'polina', name: 'Polina Kravtsova', age: 25, gender: 'f', km: 33, rank: 20, verified: true, city: 'Brest', a: '#9D174D', b: '#FBCFE8', tags: ['design', 'cities'] },
      { id: 'chloe', name: 'Chloe Adams', age: 34, gender: 'f', km: 8, rank: 21, verified: true, city: 'Chicago', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'cooking'] },
      { id: 'lucia', name: 'Lucia Bianchi', age: 31, gender: 'f', km: 39, rank: 22, verified: true, city: 'Rome', a: '#9A3412', b: '#FDBA74', tags: ['markets', 'walks'] },
      { id: 'anastasia', name: 'Anastasia Melnyk', age: 22, gender: 'f', km: 25, rank: 23, verified: true, city: 'Odesa', a: '#1C1917', b: '#FDA4AF', tags: ['cities', 'walks'] },
      { id: 'marie', name: 'Marie Peeters', age: 33, gender: 'f', km: 14, rank: 24, verified: true, city: 'Brussels', a: '#9F1239', b: '#FB7185', tags: ['design', 'books'] },
      { id: 'svetlana', name: 'Svetlana Orlova', age: 36, gender: 'f', km: 46, rank: 25, verified: true, city: 'Kazan', a: '#7C2D12', b: '#FECACA', tags: ['books', 'cities'] },
      { id: 'hanna', name: 'Hanna Virtanen', age: 25, gender: 'f', km: 6, rank: 26, verified: true, city: 'Helsinki', a: '#9D174D', b: '#FBCFE8', tags: ['design', 'walks'] },
      { id: 'ingrid', name: 'Ingrid Nielsen', age: 36, gender: 'f', km: 31, rank: 27, verified: true, city: 'Copenhagen', a: '#B45309', b: '#FDE68A', tags: ['cooking', 'markets'] },
      { id: 'hana', name: 'Hana Sato', age: 37, gender: 'f', km: 29, rank: 40, verified: true, city: 'Tokyo', a: '#9D174D', b: '#FB7185', tags: ['design', 'cooking'] },
      { id: 'yuna', name: 'Yuna Park', age: 23, gender: 'f', km: 13, rank: 41, verified: true, city: 'Seoul', a: '#BE123C', b: '#FDA4AF', tags: ['design', 'walks'] },
      { id: 'iris', name: 'Iris Chen', age: 39, gender: 'f', km: 41, rank: 42, verified: true, city: 'Singapore', a: '#9F1239', b: '#FB7185', tags: ['design', 'walks'] },
      { id: 'noor', name: 'Noor Hassan', age: 38, gender: 'f', km: 35, rank: 43, verified: true, city: 'Dubai', a: '#9A3412', b: '#FDE68A', tags: ['cities', 'portraits'] },
      { id: 'mila', name: 'Mila Horak', age: 20, gender: 'f', km: 11, rank: 28, verified: true, city: 'Prague', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'walks'] },
      { id: 'klara', name: 'Klara Nagy', age: 21, gender: 'f', km: 24, rank: 29, verified: true, city: 'Budapest', a: '#9F1239', b: '#FECDD3', tags: ['books', 'cities'] },
      { id: 'nargiza', name: 'Nargiza Atayeva', age: 21, gender: 'f', km: 42, rank: 30, verified: true, city: 'Mary', a: '#B45309', b: '#FDE68A', tags: ['walks', 'books'] },
      { id: 'tanya', name: 'Tanya Morozova', age: 27, gender: 'f', km: 17, rank: 31, verified: true, city: 'Samara', a: '#7C2D12', b: '#FECACA', tags: ['cities', 'books'] },
      { id: 'nadia', name: 'Nadia Wisniewska', age: 35, gender: 'f', km: 29, rank: 32, verified: true, city: 'Warsaw', a: '#BE123C', b: '#F9A8D4', tags: ['books', 'cities'] },
      { id: 'vera', name: 'Vera Savina', age: 37, gender: 'f', km: 8, rank: 33, verified: true, city: 'Minsk', a: '#9D174D', b: '#FBCFE8', tags: ['books', 'walks'] },
      { id: 'irina', name: 'Irina Belova', age: 38, gender: 'f', km: 36, rank: 34, verified: true, city: 'Moscow', a: '#9F1239', b: '#FECDD3', tags: ['books', 'cities'] },
      { id: 'oksana', name: 'Oksana Shevchenko', age: 39, gender: 'f', km: 22, rank: 35, verified: true, city: 'Kharkiv', a: '#9A3412', b: '#FDE68A', tags: ['walks', 'cities'] },
      { id: 'elina', name: 'Elina Tamm', age: 40, gender: 'f', km: 45, rank: 36, verified: true, city: 'Tallinn', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'walks'] },
      { id: 'leo', name: 'Leo Martín', age: 31, gender: 'm', km: 42, rank: 80, verified: true, city: 'Barcelona', a: '#1C1917', b: '#FB7185', tags: ['houses', 'cities'] },
      { id: 'noah', name: 'Noah Keller', age: 33, gender: 'm', km: 46, rank: 81, verified: false, city: 'Berlin', a: '#9D174D', b: '#FB7185', tags: ['piano', 'cities'] },
      { id: 'adam', name: 'Adam Cole', age: 30, gender: 'm', km: 40, rank: 82, verified: true, city: 'Boston', a: '#1C1917', b: '#A8A29E', tags: ['books', 'cities'] },
      { id: 'mark', name: 'Mark Vogel', age: 35, gender: 'm', km: 28, rank: 83, verified: false, city: 'Munich', a: '#9D174D', b: '#FBCFE8', tags: ['piano', 'cities'] },
      { id: 'james', name: 'James Hartley', age: 31, gender: 'm', km: 11, rank: 84, verified: true, city: 'London', a: '#9D174D', b: '#FBCFE8', tags: ['books', 'cities'] },
      { id: 'julien', name: 'Julien Moreau', age: 28, gender: 'm', km: 23, rank: 85, verified: true, city: 'Paris', a: '#9F1239', b: '#F9A8D4', tags: ['cooking', 'markets'] },
      { id: 'marco', name: 'Marco Ricci', age: 34, gender: 'm', km: 17, rank: 86, verified: true, city: 'Rome', a: '#9A3412', b: '#FDBA74', tags: ['cities', 'walks'] },
      { id: 'dmitri', name: 'Dmitri Sokolov', age: 27, gender: 'm', km: 38, rank: 87, verified: true, city: 'Moscow', a: '#7C2D12', b: '#FECACA', tags: ['cities', 'books'] },
      { id: 'andriy', name: 'Andriy Koval', age: 26, gender: 'm', km: 29, rank: 88, verified: true, city: 'Kyiv', a: '#9A3412', b: '#FDE68A', tags: ['design', 'cities'] },
      { id: 'erik', name: 'Erik Lind', age: 30, gender: 'm', km: 7, rank: 89, verified: true, city: 'Stockholm', a: '#9F1239', b: '#FECDD3', tags: ['piano', 'walks'] },
      { id: 'lucas', name: 'Lucas Almeida', age: 29, gender: 'm', km: 44, rank: 90, verified: true, city: 'Sao Paulo', a: '#B45309', b: '#FDE68A', tags: ['markets', 'cities'] },
      { id: 'kenji', name: 'Kenji Mori', age: 33, gender: 'm', km: 21, rank: 91, verified: true, city: 'Tokyo', a: '#1C1917', b: '#FDA4AF', tags: ['design', 'cities'] },
      { id: 'omar', name: 'Omar Haddad', age: 32, gender: 'm', km: 35, rank: 92, verified: true, city: 'Dubai', a: '#B45309', b: '#FDE68A', tags: ['cities', 'houses'] },
      { id: 'emre', name: 'Emre Yilmaz', age: 25, gender: 'm', km: 9, rank: 93, verified: true, city: 'Istanbul', a: '#9F1239', b: '#FECDD3', tags: ['walks', 'books'] },
      { id: 'liam', name: 'Liam Walsh', age: 36, gender: 'm', km: 47, rank: 94, verified: true, city: 'Sydney', a: '#9D174D', b: '#FBCFE8', tags: ['walks', 'cities'] },
      { id: 'sean', name: 'Sean Murphy', age: 24, gender: 'm', km: 18, rank: 95, verified: true, city: 'Dublin', a: '#9A3412', b: '#FDBA74', tags: ['books', 'cities'] },
      { id: 'pavel', name: 'Pavel Romanov', age: 21, gender: 'm', km: 14, rank: 96, verified: true, city: 'Minsk', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'walks'] },
      { id: 'anton', name: 'Anton Melnyk', age: 23, gender: 'm', km: 27, rank: 97, verified: true, city: 'Kyiv', a: '#9A3412', b: '#FDE68A', tags: ['cities', 'books'] },
      { id: 'henrik', name: 'Henrik Dahl', age: 37, gender: 'm', km: 19, rank: 98, verified: true, city: 'Oslo', a: '#9F1239', b: '#FECDD3', tags: ['walks', 'houses'] },
      { id: 'victor', name: 'Victor Bernard', age: 38, gender: 'm', km: 33, rank: 99, verified: true, city: 'Lyon', a: '#9F1239', b: '#F9A8D4', tags: ['books', 'cities'] },
      { id: 'daniel', name: 'Daniel Brooks', age: 39, gender: 'm', km: 41, rank: 100, verified: true, city: 'Chicago', a: '#1C1917', b: '#A8A29E', tags: ['cities', 'houses'] },
      { id: 'sergei', name: 'Sergei Orlov', age: 40, gender: 'm', km: 12, rank: 101, verified: true, city: 'Kazan', a: '#7C2D12', b: '#FECACA', tags: ['cities', 'books'] },
      { id: 'aisyah', name: 'Aisyah Rahman', age: 24, gender: 'f', km: 6, rank: 44, verified: true, city: 'Kuala Lumpur', a: '#9F1239', b: '#FECDD3', tags: ['cities', 'books'] },
      { id: 'nurul', name: 'Nurul Idris', age: 27, gender: 'f', km: 18, rank: 45, verified: true, city: 'George Town', a: '#9F1239', b: '#FECDD3', tags: ['walks', 'books'] },
      { id: 'meiling', name: 'Mei Ling Chen', age: 29, gender: 'f', km: 31, rank: 46, verified: true, city: 'Guangzhou', a: '#9D174D', b: '#FBCFE8', tags: ['design', 'cities'] },
      { id: 'divya', name: 'Divya Nair', age: 33, gender: 'f', km: 14, rank: 47, verified: true, city: 'Shah Alam', a: '#B45309', b: '#FDE68A', tags: ['books', 'walks'] },
      { id: 'farah', name: 'Farah Aziz', age: 22, gender: 'f', km: 42, rank: 48, verified: true, city: 'Malacca', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'markets'] },
      { id: 'liyana', name: 'Liyana Omar', age: 36, gender: 'f', km: 23, rank: 49, verified: true, city: 'Johor Bahru', a: '#B45309', b: '#FDE68A', tags: ['walks', 'cities'] },
      { id: 'yasmin', name: 'Yasmin Shah', age: 26, gender: 'f', km: 9, rank: 50, verified: true, city: 'Kuching', a: '#9A3412', b: '#FDBA74', tags: ['cities', 'walks'] },
      { id: 'intan', name: 'Intan Musa', age: 38, gender: 'f', km: 37, rank: 51, verified: true, city: 'Kota Kinabalu', a: '#9D174D', b: '#FBCFE8', tags: ['books', 'cities'] },
      { id: 'huda', name: 'Huda Karim', age: 23, gender: 'f', km: 11, rank: 52, verified: true, city: 'Petaling Jaya', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'books'] },
      { id: 'syafiqah', name: 'Syafiqah Abdullah', age: 25, gender: 'f', km: 16, rank: 53, verified: true, city: 'Subang Jaya', a: '#9F1239', b: '#FECDD3', tags: ['design', 'cities'] },
      { id: 'peiying', name: 'Pei Ying Zhou', age: 31, gender: 'f', km: 28, rank: 54, verified: true, city: 'Shenzhen', a: '#9F1239', b: '#FECDD3', tags: ['books', 'cities'] },
      { id: 'amira', name: 'Amira Hassan', age: 28, gender: 'f', km: 33, rank: 55, verified: true, city: 'Alor Setar', a: '#9F1239', b: '#F9A8D4', tags: ['walks', 'books'] },
      { id: 'kavitha', name: 'Kavitha Rajan', age: 34, gender: 'f', km: 21, rank: 56, verified: true, city: 'Kuantan', a: '#9A3412', b: '#FDBA74', tags: ['cities', 'walks'] },
      { id: 'nadiah', name: 'Nadiah Yusof', age: 23, gender: 'f', km: 39, rank: 57, verified: true, city: 'Taiping', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'markets'] },
      { id: 'suzanne', name: 'Su Wen Lin', age: 37, gender: 'f', km: 44, rank: 58, verified: true, city: 'Chengdu', a: '#1C1917', b: '#A8A29E', tags: ['books', 'cities'] },
      { id: 'balqis', name: 'Balqis Osman', age: 30, gender: 'f', km: 19, rank: 59, verified: true, city: 'Sandakan', a: '#9A3412', b: '#FDBA74', tags: ['markets', 'walks'] },
      { id: 'fatimah', name: 'Fatimah Zain', age: 40, gender: 'f', km: 8, rank: 60, verified: true, city: 'Putrajaya', a: '#B45309', b: '#FDE68A', tags: ['cities', 'walks'] },
      { id: 'jiawen', name: 'Jia Wen Xu', age: 22, gender: 'f', km: 27, rank: 61, verified: true, city: 'Hangzhou', a: '#9D174D', b: '#FECDD3', tags: ['cities', 'books'] },
      { id: 'rashida', name: 'Rashida Malik', age: 35, gender: 'f', km: 36, rank: 62, verified: true, city: 'Kangar', a: '#B45309', b: '#FDE68A', tags: ['books', 'walks'] },
      { id: 'wani', name: 'Wani Salim', age: 26, gender: 'f', km: 15, rank: 63, verified: true, city: 'Butterworth', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'books'] },
      { id: 'zalika', name: 'Zalika Rahman', age: 29, gender: 'f', km: 5, rank: 64, verified: true, city: 'Kuala Lumpur', a: '#0F172A', b: '#F9A8D4', tags: ['cities', 'design'] },
      { id: 'soraya', name: 'Soraya Hassan', age: 32, gender: 'f', km: 12, rank: 65, verified: true, city: 'Petaling Jaya', a: '#9F1239', b: '#FECDD3', tags: ['cities', 'books'] },
      { id: 'elaine', name: 'Yi Ning Zhao', age: 27, gender: 'f', km: 20, rank: 66, verified: true, city: 'Shanghai', a: '#9F1239', b: '#F9A8D4', tags: ['cities', 'design'] },
      { id: 'huixin', name: 'Hui Xin Li', age: 26, gender: 'f', km: 7, rank: 67, verified: true, city: 'Beijing', a: '#1C1917', b: '#A8A29E', tags: ['cities', 'design'] },
      { id: 'sabrina', name: 'Sabrina Musa', age: 30, gender: 'f', km: 17, rank: 68, verified: true, city: 'Malacca', a: '#B45309', b: '#FDE68A', tags: ['walks', 'cities'] },
      { id: 'meiqi', name: 'Mei Qi Huang', age: 28, gender: 'f', km: 10, rank: 69, verified: true, city: 'Shanghai', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'books'] },
      { id: 'annabel', name: 'An Qi Cheung', age: 25, gender: 'f', km: 13, rank: 70, verified: true, city: 'Hong Kong', a: '#9F1239', b: '#FECDD3', tags: ['cities', 'design'] },
      { id: 'poppy', name: 'Poppy Reed', age: 27, gender: 'f', km: 22, rank: 71, verified: true, city: 'Manchester', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'books'] },
      { id: 'hannahc', name: 'Hannah Cole', age: 24, gender: 'f', km: 34, rank: 72, verified: true, city: 'Bristol', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'imogen', name: 'Imogen Hart', age: 30, gender: 'f', km: 9, rank: 73, verified: true, city: 'London', a: '#0F172A', b: '#F9A8D4', tags: ['cities', 'design'] },
      { id: 'camille', name: 'Camille Bernard', age: 26, gender: 'f', km: 18, rank: 74, verified: true, city: 'Nantes', a: '#9A3412', b: '#FDBA74', tags: ['cities', 'books'] },
      { id: 'lea', name: 'Lea Martin', age: 32, gender: 'f', km: 29, rank: 75, verified: true, city: 'Toulouse', a: '#9F1239', b: '#FECDD3', tags: ['markets', 'walks'] },
      { id: 'ines', name: 'Ines Moreau', age: 28, gender: 'f', km: 11, rank: 76, verified: true, city: 'Paris', a: '#9F1239', b: '#F9A8D4', tags: ['cities', 'design'] },
      { id: 'rina', name: 'Rina Sato', age: 26, gender: 'f', km: 16, rank: 77, verified: true, city: 'Tokyo', a: '#9D174D', b: '#FB7185', tags: ['cities', 'design'] },
      { id: 'seoyeon', name: 'Seo-yeon Kim', age: 29, gender: 'f', km: 8, rank: 78, verified: true, city: 'Seoul', a: '#BE123C', b: '#FDA4AF', tags: ['cities', 'design'] },
      { id: 'alisa', name: 'Alisa Morozova', age: 31, gender: 'f', km: 14, rank: 79, verified: true, city: 'Moscow', a: '#7C2D12', b: '#FECACA', tags: ['cities', 'books'] },
      { id: 'ruby', name: 'Ruby Bennett', age: 26, gender: 'f', km: 18, rank: 102, verified: true, city: 'Melbourne', a: '#9A3412', b: '#FDBA74', tags: ['markets', 'walks'] },
      { id: 'paige', name: 'Paige Walker', age: 24, gender: 'f', km: 12, rank: 103, verified: true, city: 'Sydney', a: '#9D174D', b: '#FBCFE8', tags: ['walks', 'cities'] },
      { id: 'brooke', name: 'Brooke Allen', age: 27, gender: 'f', km: 22, rank: 104, verified: true, city: 'Los Angeles', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'design'] },
      { id: 'nora', name: 'Nora Blake', age: 31, gender: 'f', km: 16, rank: 105, verified: true, city: 'Austin', a: '#9D174D', b: '#FBCFE8', tags: ['books', 'cities'] },
      { id: 'tessa', name: 'Tessa Quinn', age: 23, gender: 'f', km: 28, rank: 106, verified: true, city: 'Portland', a: '#B45309', b: '#FDE68A', tags: ['cities', 'walks'] },
      { id: 'marina', name: 'Marina Cole', age: 29, gender: 'f', km: 9, rank: 107, verified: true, city: 'Miami', a: '#9F1239', b: '#FECDD3', tags: ['cities', 'walks'] },
      { id: 'nuria', name: 'Nuria Soler', age: 34, gender: 'f', km: 6, rank: 108, verified: true, city: 'Barcelona', a: '#9A3412', b: '#FDBA74', tags: ['cities', 'walks'] },
      { id: 'mali', name: 'Mali Srisai', age: 25, gender: 'f', km: 14, rank: 109, verified: true, city: 'Bangkok', a: '#B45309', b: '#FDE68A', tags: ['cities', 'design'] },
      { id: 'lena', name: 'Lena Klein', age: 29, gender: 'f', km: 12, rank: 110, verified: true, city: 'Berlin', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'books'] },
      { id: 'mara', name: 'Mara Hoffmann', age: 26, gender: 'f', km: 21, rank: 111, verified: true, city: 'Hamburg', a: '#9F1239', b: '#FECDD3', tags: ['walks', 'cities'] },
      { id: 'jana', name: 'Jana Becker', age: 32, gender: 'f', km: 8, rank: 112, verified: true, city: 'Cologne', a: '#9F1239', b: '#FECDD3', tags: ['design', 'cities'] },
      { id: 'saskia', name: 'Saskia Weber', age: 24, gender: 'f', km: 33, rank: 113, verified: true, city: 'Frankfurt', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'frieda', name: 'Frieda Vogel', age: 34, gender: 'f', km: 17, rank: 114, verified: true, city: 'Munich', a: '#1C1917', b: '#A8A29E', tags: ['cities', 'books'] },
      { id: 'pia', name: 'Pia Schubert', age: 27, gender: 'f', km: 41, rank: 115, verified: true, city: 'Stuttgart', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'helene', name: 'Helene Krause', age: 31, gender: 'f', km: 6, rank: 116, verified: true, city: 'Dresden', a: '#9D174D', b: '#FBCFE8', tags: ['design', 'cities'] },
      { id: 'lotta', name: 'Lotta Fischer', age: 23, gender: 'f', km: 28, rank: 117, verified: true, city: 'Leipzig', a: '#9F1239', b: '#FECDD3', tags: ['books', 'walks'] },
      { id: 'annika', name: 'Annika Braun', age: 36, gender: 'f', km: 14, rank: 118, verified: true, city: 'Dusseldorf', a: '#9F1239', b: '#FECDD3', tags: ['cities', 'books'] },
      { id: 'nele', name: 'Nele Wagner', age: 28, gender: 'f', km: 37, rank: 119, verified: true, city: 'Bremen', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'carla', name: 'Carla Schulz', age: 33, gender: 'f', km: 19, rank: 120, verified: true, city: 'Nuremberg', a: '#1C1917', b: '#A8A29E', tags: ['design', 'cities'] },
      { id: 'mina', name: 'Mina Kruger', age: 25, gender: 'f', km: 45, rank: 121, verified: true, city: 'Hanover', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'yilin', name: 'Yi Lin Gao', age: 30, gender: 'f', km: 16, rank: 122, verified: true, city: 'Chengdu', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'books'] },
      { id: 'xue', name: 'Xue Lin', age: 26, gender: 'f', km: 9, rank: 123, verified: true, city: 'Beijing', a: '#9F1239', b: '#FECDD3', tags: ['walks', 'cities'] },
      { id: 'qian', name: 'Qian Zhao', age: 28, gender: 'f', km: 22, rank: 124, verified: true, city: 'Hangzhou', a: '#9F1239', b: '#FECDD3', tags: ['design', 'cities'] },
      { id: 'ruoxi', name: 'Ruo Xi Wu', age: 24, gender: 'f', km: 31, rank: 125, verified: true, city: 'Shenzhen', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'mengyao', name: 'Meng Yao Tan', age: 33, gender: 'f', km: 11, rank: 126, verified: true, city: 'Guangzhou', a: '#1C1917', b: '#A8A29E', tags: ['cities', 'books'] },
      { id: 'lan', name: 'Lan Zhou', age: 27, gender: 'f', km: 27, rank: 127, verified: true, city: 'Shanghai', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'mio', name: 'Mio Abe', age: 25, gender: 'f', km: 18, rank: 128, verified: true, city: 'Osaka', a: '#9D174D', b: '#FBCFE8', tags: ['design', 'cities'] },
      { id: 'yuki', name: 'Yuki Mori', age: 29, gender: 'f', km: 36, rank: 129, verified: true, city: 'Kyoto', a: '#9F1239', b: '#FECDD3', tags: ['books', 'walks'] },
      { id: 'astrid', name: 'Astrid Holm', age: 28, gender: 'f', km: 14, rank: 130, verified: true, city: 'Stockholm', a: '#9F1239', b: '#FECDD3', tags: ['cities', 'books'] },
      { id: 'maja', name: 'Maja Lind', age: 33, gender: 'f', km: 29, rank: 131, verified: true, city: 'Gothenburg', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'elin', name: 'Elin Berg', age: 24, gender: 'f', km: 7, rank: 132, verified: true, city: 'Malmo', a: '#1C1917', b: '#A8A29E', tags: ['design', 'cities'] },
      { id: 'saga', name: 'Saga Nystrom', age: 36, gender: 'f', km: 42, rank: 133, verified: true, city: 'Uppsala', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'beatriz', name: 'Beatriz Costa', age: 27, gender: 'f', km: 15, rank: 134, verified: true, city: 'Lisbon', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'books'] },
      { id: 'rita', name: 'Rita Alves', age: 31, gender: 'f', km: 26, rank: 135, verified: true, city: 'Porto', a: '#9F1239', b: '#FECDD3', tags: ['walks', 'cities'] },
      { id: 'inesp', name: 'Ines Pereira', age: 24, gender: 'f', km: 38, rank: 136, verified: true, city: 'Coimbra', a: '#9F1239', b: '#FECDD3', tags: ['design', 'cities'] },
      { id: 'catarina', name: 'Catarina Reis', age: 35, gender: 'f', km: 19, rank: 137, verified: true, city: 'Faro', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'solveig', name: 'Solveig Dahl', age: 29, gender: 'f', km: 11, rank: 138, verified: true, city: 'Oslo', a: '#1C1917', b: '#A8A29E', tags: ['cities', 'books'] },
      { id: 'thea', name: 'Thea Berg', age: 26, gender: 'f', km: 34, rank: 139, verified: true, city: 'Bergen', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'idun', name: 'Idun Hauge', age: 34, gender: 'f', km: 8, rank: 140, verified: true, city: 'Trondheim', a: '#9D174D', b: '#FBCFE8', tags: ['design', 'cities'] },
      { id: 'liv', name: 'Liv Solberg', age: 23, gender: 'f', km: 46, rank: 141, verified: true, city: 'Tromso', a: '#9F1239', b: '#FECDD3', tags: ['books', 'walks'] },
      { id: 'elsa', name: 'Elsa Huber', age: 30, gender: 'f', km: 13, rank: 142, verified: true, city: 'Vienna', a: '#9F1239', b: '#FECDD3', tags: ['cities', 'books'] },
      { id: 'lara', name: 'Lara Steiner', age: 25, gender: 'f', km: 28, rank: 143, verified: true, city: 'Salzburg', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'marlene', name: 'Marlene Gruber', age: 37, gender: 'f', km: 21, rank: 144, verified: true, city: 'Graz', a: '#1C1917', b: '#A8A29E', tags: ['design', 'cities'] },
      { id: 'sophiea', name: 'Sophie Aigner', age: 28, gender: 'f', km: 40, rank: 145, verified: true, city: 'Innsbruck', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'elise', name: 'Elise Peeters', age: 27, gender: 'f', km: 10, rank: 146, verified: true, city: 'Brussels', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'books'] },
      { id: 'noemie', name: 'Noemie Laurent', age: 32, gender: 'f', km: 24, rank: 147, verified: true, city: 'Antwerp', a: '#9F1239', b: '#FECDD3', tags: ['walks', 'cities'] },
      { id: 'lien', name: 'Lien Jacobs', age: 24, gender: 'f', km: 17, rank: 148, verified: true, city: 'Ghent', a: '#9F1239', b: '#FECDD3', tags: ['design', 'cities'] },
      { id: 'fien', name: 'Fien Claes', age: 35, gender: 'f', km: 36, rank: 149, verified: true, city: 'Bruges', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'aino', name: 'Aino Virtanen', age: 27, gender: 'f', km: 9, rank: 150, verified: true, city: 'Helsinki', a: '#1C1917', b: '#A8A29E', tags: ['cities', 'books'] },
      { id: 'saara', name: 'Saara Korhonen', age: 31, gender: 'f', km: 22, rank: 151, verified: true, city: 'Tampere', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'emmi', name: 'Emmi Laine', age: 24, gender: 'f', km: 15, rank: 152, verified: true, city: 'Turku', a: '#9D174D', b: '#FBCFE8', tags: ['design', 'cities'] },
      { id: 'pinja', name: 'Pinja Niemi', age: 36, gender: 'f', km: 44, rank: 153, verified: true, city: 'Oulu', a: '#9F1239', b: '#FECDD3', tags: ['books', 'walks'] },
      { id: 'freja', name: 'Freja Nielsen', age: 28, gender: 'f', km: 12, rank: 154, verified: true, city: 'Copenhagen', a: '#9F1239', b: '#FECDD3', tags: ['cities', 'books'] },
      { id: 'idad', name: 'Ida Moller', age: 25, gender: 'f', km: 30, rank: 155, verified: true, city: 'Aarhus', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'mette', name: 'Mette Sorensen', age: 33, gender: 'f', km: 18, rank: 156, verified: true, city: 'Odense', a: '#1C1917', b: '#A8A29E', tags: ['design', 'cities'] },
      { id: 'naja', name: 'Naja Holm', age: 30, gender: 'f', km: 39, rank: 157, verified: true, city: 'Aalborg', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'tereza', name: 'Tereza Horak', age: 26, gender: 'f', km: 8, rank: 158, verified: true, city: 'Prague', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'books'] },
      { id: 'barbora', name: 'Barbora Novak', age: 32, gender: 'f', km: 27, rank: 159, verified: true, city: 'Brno', a: '#9F1239', b: '#FECDD3', tags: ['walks', 'cities'] },
      { id: 'nikola', name: 'Nikola Svoboda', age: 24, gender: 'f', km: 16, rank: 160, verified: true, city: 'Ostrava', a: '#9F1239', b: '#FECDD3', tags: ['design', 'cities'] },
      { id: 'adela', name: 'Adela Kral', age: 35, gender: 'f', km: 41, rank: 161, verified: true, city: 'Plzen', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'zsofia', name: 'Zsofia Nagy', age: 29, gender: 'f', km: 13, rank: 162, verified: true, city: 'Budapest', a: '#1C1917', b: '#A8A29E', tags: ['cities', 'books'] },
      { id: 'reka', name: 'Reka Kovacs', age: 23, gender: 'f', km: 25, rank: 163, verified: true, city: 'Debrecen', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'boglarka', name: 'Boglarka Toth', age: 34, gender: 'f', km: 19, rank: 164, verified: true, city: 'Szeged', a: '#9D174D', b: '#FBCFE8', tags: ['design', 'cities'] },
      { id: 'dorina', name: 'Dorina Kiss', age: 27, gender: 'f', km: 37, rank: 165, verified: true, city: 'Pecs', a: '#9F1239', b: '#FECDD3', tags: ['books', 'walks'] },
      { id: 'katrin', name: 'Katrin Tamm', age: 30, gender: 'f', km: 11, rank: 166, verified: true, city: 'Tallinn', a: '#9F1239', b: '#FECDD3', tags: ['cities', 'books'] },
      { id: 'liis', name: 'Liis Kask', age: 25, gender: 'f', km: 23, rank: 167, verified: true, city: 'Tartu', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'maarja', name: 'Maarja Saar', age: 33, gender: 'f', km: 34, rank: 168, verified: true, city: 'Parnu', a: '#1C1917', b: '#A8A29E', tags: ['design', 'cities'] },
      { id: 'helina', name: 'Helina Reis', age: 28, gender: 'f', km: 46, rank: 169, verified: true, city: 'Narva', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'alba', name: 'Alba Ruiz', age: 27, gender: 'f', km: 14, rank: 170, verified: true, city: 'Madrid', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'books'] },
      { id: 'mar', name: 'Mar Vidal', age: 31, gender: 'f', km: 28, rank: 171, verified: true, city: 'Valencia', a: '#9F1239', b: '#FECDD3', tags: ['walks', 'cities'] },
      { id: 'claudia', name: 'Claudia Navarro', age: 24, gender: 'f', km: 9, rank: 172, verified: true, city: 'Seville', a: '#9F1239', b: '#FECDD3', tags: ['design', 'cities'] },
      { id: 'laia', name: 'Laia Ferrer', age: 34, gender: 'f', km: 42, rank: 173, verified: true, city: 'Bilbao', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'giulia', name: 'Giulia Conti', age: 28, gender: 'f', km: 16, rank: 174, verified: true, city: 'Milan', a: '#1C1917', b: '#A8A29E', tags: ['cities', 'books'] },
      { id: 'chiara', name: 'Chiara Romano', age: 25, gender: 'f', km: 31, rank: 175, verified: true, city: 'Florence', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'francesca', name: 'Francesca Greco', age: 33, gender: 'f', km: 20, rank: 176, verified: true, city: 'Naples', a: '#9D174D', b: '#FBCFE8', tags: ['design', 'cities'] },
      { id: 'beatrice', name: 'Beatrice Fontana', age: 30, gender: 'f', km: 38, rank: 177, verified: true, city: 'Turin', a: '#9F1239', b: '#FECDD3', tags: ['books', 'walks'] },
      { id: 'zofia', name: 'Zofia Kowalska', age: 27, gender: 'f', km: 12, rank: 178, verified: true, city: 'Krakow', a: '#9F1239', b: '#FECDD3', tags: ['cities', 'books'] },
      { id: 'kasia', name: 'Kasia Nowak', age: 24, gender: 'f', km: 29, rank: 179, verified: true, city: 'Gdansk', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'magda', name: 'Magda Zielinska', age: 32, gender: 'f', km: 18, rank: 180, verified: true, city: 'Wroclaw', a: '#1C1917', b: '#A8A29E', tags: ['design', 'cities'] },
      { id: 'aga', name: 'Aga Wisniewska', age: 36, gender: 'f', km: 44, rank: 181, verified: true, city: 'Poznan', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'aoife', name: 'Aoife Murphy', age: 26, gender: 'f', km: 8, rank: 182, verified: true, city: 'Dublin', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'books'] },
      { id: 'niamh', name: 'Niamh Kelly', age: 30, gender: 'f', km: 22, rank: 183, verified: true, city: 'Cork', a: '#9F1239', b: '#FECDD3', tags: ['walks', 'cities'] },
      { id: 'orla', name: 'Orla Byrne', age: 23, gender: 'f', km: 35, rank: 184, verified: true, city: 'Galway', a: '#9F1239', b: '#FECDD3', tags: ['design', 'cities'] },
      { id: 'maeve', name: 'Maeve Walsh', age: 35, gender: 'f', km: 17, rank: 185, verified: true, city: 'Limerick', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'wei', name: 'Wei Chen', age: 28, gender: 'm', km: 11, rank: 186, verified: true, city: 'Shanghai', a: '#1C1917', b: '#A8A29E', tags: ['cities', 'books'] },
      { id: 'haoz', name: 'Hao Zhang', age: 31, gender: 'm', km: 22, rank: 187, verified: true, city: 'Beijing', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'junli', name: 'Jun Li', age: 26, gender: 'm', km: 9, rank: 188, verified: true, city: 'Shenzhen', a: '#9D174D', b: '#FBCFE8', tags: ['design', 'cities'] },
      { id: 'taow', name: 'Tao Wang', age: 34, gender: 'm', km: 30, rank: 189, verified: true, city: 'Chengdu', a: '#9F1239', b: '#FECDD3', tags: ['books', 'walks'] },
      { id: 'mingz', name: 'Ming Zhou', age: 29, gender: 'm', km: 16, rank: 190, verified: true, city: 'Hangzhou', a: '#9F1239', b: '#FECDD3', tags: ['cities', 'books'] },
      { id: 'boli', name: 'Bo Liu', age: 24, gender: 'm', km: 40, rank: 191, verified: true, city: 'Guangzhou', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'kaix', name: 'Kai Xu', age: 33, gender: 'm', km: 7, rank: 192, verified: true, city: 'Nanjing', a: '#1C1917', b: '#A8A29E', tags: ['design', 'cities'] },
      { id: 'pengh', name: 'Peng Huang', age: 27, gender: 'm', km: 25, rank: 193, verified: true, city: 'Wuhan', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'leis', name: 'Lei Sun', age: 30, gender: 'm', km: 18, rank: 194, verified: true, city: 'Xian', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'books'] },
      { id: 'dongm', name: 'Dong Ma', age: 36, gender: 'm', km: 35, rank: 195, verified: true, city: 'Chongqing', a: '#9F1239', b: '#FECDD3', tags: ['walks', 'cities'] },
      { id: 'fengh', name: 'Feng He', age: 23, gender: 'm', km: 13, rank: 196, verified: true, city: 'Qingdao', a: '#9F1239', b: '#FECDD3', tags: ['design', 'cities'] },
      { id: 'yangg', name: 'Yang Gao', age: 32, gender: 'm', km: 44, rank: 197, verified: true, city: 'Tianjin', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'minjae', name: 'Min-jae Park', age: 27, gender: 'm', km: 8, rank: 198, verified: true, city: 'Seoul', a: '#1C1917', b: '#A8A29E', tags: ['cities', 'books'] },
      { id: 'jihoon', name: 'Ji-hoon Kim', age: 31, gender: 'm', km: 21, rank: 199, verified: true, city: 'Busan', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'seungwoo', name: 'Seung-woo Lee', age: 24, gender: 'm', km: 14, rank: 200, verified: true, city: 'Incheon', a: '#9D174D', b: '#FBCFE8', tags: ['design', 'cities'] },
      { id: 'hyunwoo', name: 'Hyun-woo Choi', age: 29, gender: 'm', km: 33, rank: 201, verified: true, city: 'Daegu', a: '#9F1239', b: '#FECDD3', tags: ['books', 'walks'] },
      { id: 'taehyun', name: 'Tae-hyun Jung', age: 33, gender: 'm', km: 19, rank: 202, verified: true, city: 'Daejeon', a: '#9F1239', b: '#FECDD3', tags: ['cities', 'books'] },
      { id: 'sungmin', name: 'Sung-min Yoon', age: 26, gender: 'm', km: 27, rank: 203, verified: true, city: 'Gwangju', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'dohyun', name: 'Do-hyun Han', age: 35, gender: 'm', km: 12, rank: 204, verified: true, city: 'Suwon', a: '#1C1917', b: '#A8A29E', tags: ['design', 'cities'] },
      { id: 'jaehyuk', name: 'Jae-hyuk Shin', age: 30, gender: 'm', km: 41, rank: 205, verified: true, city: 'Jeju', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'hafiz', name: 'Hafiz Rahman', age: 27, gender: 'm', km: 6, rank: 206, verified: true, city: 'Kuala Lumpur', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'books'] },
      { id: 'azlan', name: 'Azlan Idris', age: 31, gender: 'm', km: 18, rank: 207, verified: true, city: 'George Town', a: '#9F1239', b: '#FECDD3', tags: ['walks', 'cities'] },
      { id: 'danial', name: 'Danial Omar', age: 24, gender: 'm', km: 29, rank: 208, verified: true, city: 'Johor Bahru', a: '#9F1239', b: '#FECDD3', tags: ['design', 'cities'] },
      { id: 'arif', name: 'Arif Shah', age: 29, gender: 'm', km: 15, rank: 209, verified: true, city: 'Kuching', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'rizal', name: 'Rizal Musa', age: 33, gender: 'm', km: 37, rank: 210, verified: true, city: 'Kota Kinabalu', a: '#1C1917', b: '#A8A29E', tags: ['cities', 'books'] },
      { id: 'ikram', name: 'Ikram Hassan', age: 26, gender: 'm', km: 11, rank: 211, verified: true, city: 'Ipoh', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'farid', name: 'Farid Aziz', age: 35, gender: 'm', km: 23, rank: 212, verified: true, city: 'Malacca', a: '#9D174D', b: '#FBCFE8', tags: ['design', 'cities'] },
      { id: 'harith', name: 'Harith Nair', age: 23, gender: 'm', km: 8, rank: 213, verified: true, city: 'Shah Alam', a: '#9F1239', b: '#FECDD3', tags: ['books', 'walks'] },
      { id: 'niran', name: 'Niran Srisai', age: 28, gender: 'm', km: 14, rank: 214, verified: true, city: 'Bangkok', a: '#9F1239', b: '#FECDD3', tags: ['cities', 'books'] },
      { id: 'kitti', name: 'Kitti Chai', age: 32, gender: 'm', km: 26, rank: 215, verified: true, city: 'Chiang Mai', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'somchai', name: 'Somchai Wattana', age: 26, gender: 'm', km: 39, rank: 216, verified: true, city: 'Phuket', a: '#1C1917', b: '#A8A29E', tags: ['design', 'cities'] },
      { id: 'anan', name: 'Anan Phong', age: 34, gender: 'm', km: 17, rank: 217, verified: true, city: 'Pattaya', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'worawit', name: 'Worawit Saetang', age: 24, gender: 'm', km: 31, rank: 218, verified: true, city: 'Hat Yai', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'books'] },
      { id: 'pracha', name: 'Pracha Boonmee', age: 29, gender: 'm', km: 12, rank: 219, verified: true, city: 'Khon Kaen', a: '#9F1239', b: '#FECDD3', tags: ['walks', 'cities'] },
      { id: 'thanapol', name: 'Thanapol Dee', age: 31, gender: 'm', km: 44, rank: 220, verified: true, city: 'Chiang Rai', a: '#9F1239', b: '#FECDD3', tags: ['design', 'cities'] },
      { id: 'noppadon', name: 'Noppadon Kitti', age: 27, gender: 'm', km: 20, rank: 221, verified: true, city: 'Nakhon Ratchasima', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'maksim', name: 'Maksim Lis', age: 28, gender: 'm', km: 9, rank: 222, verified: true, city: 'Minsk', a: '#1C1917', b: '#A8A29E', tags: ['cities', 'books'] },
      { id: 'igor', name: 'Igor Kravtsov', age: 33, gender: 'm', km: 24, rank: 223, verified: true, city: 'Brest', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'vladb', name: 'Vlad Savin', age: 26, gender: 'm', km: 16, rank: 224, verified: true, city: 'Gomel', a: '#9D174D', b: '#FBCFE8', tags: ['design', 'cities'] },
      { id: 'artyom', name: 'Artyom Novik', age: 24, gender: 'm', km: 38, rank: 225, verified: true, city: 'Grodno', a: '#9F1239', b: '#FECDD3', tags: ['books', 'walks'] },
      { id: 'olegb', name: 'Oleg Pavlenko', age: 31, gender: 'm', km: 13, rank: 226, verified: true, city: 'Vitebsk', a: '#9F1239', b: '#FECDD3', tags: ['cities', 'books'] },
      { id: 'romanb', name: 'Roman Bely', age: 29, gender: 'm', km: 27, rank: 227, verified: true, city: 'Mogilev', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'bohdan', name: 'Bohdan Koval', age: 28, gender: 'm', km: 11, rank: 228, verified: true, city: 'Lviv', a: '#1C1917', b: '#A8A29E', tags: ['design', 'cities'] },
      { id: 'taras', name: 'Taras Bondar', age: 31, gender: 'm', km: 22, rank: 229, verified: true, city: 'Kharkiv', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'mykola', name: 'Mykola Melnyk', age: 26, gender: 'm', km: 18, rank: 230, verified: true, city: 'Odesa', a: '#9D174D', b: '#FBCFE8', tags: ['cities', 'books'] },
      { id: 'yuriy', name: 'Yuriy Kravets', age: 34, gender: 'm', km: 35, rank: 231, verified: true, city: 'Dnipro', a: '#9F1239', b: '#FECDD3', tags: ['walks', 'cities'] },
      { id: 'oleks', name: 'Oleksandr Petrenko', age: 29, gender: 'm', km: 14, rank: 232, verified: true, city: 'Zaporizhzhia', a: '#9F1239', b: '#FECDD3', tags: ['design', 'cities'] },
      { id: 'vasyl', name: 'Vasyl Romaniuk', age: 33, gender: 'm', km: 8, rank: 233, verified: true, city: 'Kyiv', a: '#9A3412', b: '#FDBA74', tags: ['books', 'walks'] },
      { id: 'tobias', name: 'Tobias Klein', age: 29, gender: 'm', km: 15, rank: 234, verified: true, city: 'Berlin', a: '#1C1917', b: '#A8A29E', tags: ['cities', 'books'] },
      { id: 'felix', name: 'Felix Hoffmann', age: 34, gender: 'm', km: 28, rank: 235, verified: true, city: 'Hamburg', a: '#9A3412', b: '#FDBA74', tags: ['walks', 'cities'] },
      { id: 'jonas', name: 'Jonas Becker', age: 26, gender: 'm', km: 10, rank: 236, verified: true, city: 'Cologne', a: '#9D174D', b: '#FBCFE8', tags: ['design', 'cities'] },
      { id: 'lukas', name: 'Lukas Vogel', age: 31, gender: 'm', km: 36, rank: 237, verified: true, city: 'Munich', a: '#9F1239', b: '#FECDD3', tags: ['books', 'walks'] },
    ];

    const CITY_CC = {
      London: 'GB', Moscow: 'RU', Kyiv: 'UA', Minsk: 'BY', Paris: 'FR', Ashgabat: 'TM', Dushanbe: 'TJ',
      Stockholm: 'SE', Milan: 'IT', Warsaw: 'PL', Lisbon: 'PT', 'St Petersburg': 'RU', 'New York': 'US',
      Lviv: 'UA', Oslo: 'NO', Lyon: 'FR', Vienna: 'AT', Turkmenabat: 'TM', Khujand: 'TJ', Brest: 'BY',
      Chicago: 'US', Rome: 'IT', Odesa: 'UA', Brussels: 'BE', Kazan: 'RU', Helsinki: 'FI', Copenhagen: 'DK',
      Tokyo: 'JP', Seoul: 'KR', Singapore: 'SG', Dubai: 'AE', Prague: 'CZ', Budapest: 'HU', Mary: 'TM',
      Samara: 'RU', Kharkiv: 'UA', Tallinn: 'EE', Barcelona: 'ES', Berlin: 'DE', Boston: 'US', Munich: 'DE',
      'Sao Paulo': 'BR', Istanbul: 'TR', Sydney: 'AU', Dublin: 'IE', Melbourne: 'AU', 'Los Angeles': 'US', Austin: 'US', Portland: 'US', Miami: 'US', Bangkok: 'TH', 'Kuala Lumpur': 'MY', 'George Town': 'MY', 'Johor Bahru': 'MY', Ipoh: 'MY', Malacca: 'MY', Kuching: 'MY',
      'Kota Kinabalu': 'MY', 'Shah Alam': 'MY', 'Petaling Jaya': 'MY', 'Subang Jaya': 'MY', Seremban: 'MY',
      'Alor Setar': 'MY', Kuantan: 'MY', Taiping: 'MY', Miri: 'MY', Sandakan: 'MY', Putrajaya: 'MY',
      Kluang: 'MY', Kangar: 'MY', Butterworth: 'MY', Manchester: 'GB', Bristol: 'GB', Nantes: 'FR', Toulouse: 'FR',
      Guangzhou: 'CN', Shenzhen: 'CN', Chengdu: 'CN', Hangzhou: 'CN', Shanghai: 'CN', Beijing: 'CN', 'Hong Kong': 'HK',
      'Aalborg': 'DK',
      'Aarhus': 'DK',
      'Antwerp': 'BE',
      'Bangkok': 'TH',
      'Beijing': 'CN',
      'Bergen': 'NO',
      'Berlin': 'DE',
      'Bilbao': 'ES',
      'Bremen': 'DE',
      'Brest': 'BY',
      'Brno': 'CZ',
      'Bruges': 'BE',
      'Brussels': 'BE',
      'Budapest': 'HU',
      'Busan': 'KR',
      'Chengdu': 'CN',
      'Chiang Mai': 'TH',
      'Chiang Rai': 'TH',
      'Chongqing': 'CN',
      'Coimbra': 'PT',
      'Cologne': 'DE',
      'Copenhagen': 'DK',
      'Cork': 'IE',
      'Daegu': 'KR',
      'Daejeon': 'KR',
      'Debrecen': 'HU',
      'Dnipro': 'UA',
      'Dresden': 'DE',
      'Dublin': 'IE',
      'Dusseldorf': 'DE',
      'Faro': 'PT',
      'Florence': 'IT',
      'Frankfurt': 'DE',
      'Galway': 'IE',
      'Gdansk': 'PL',
      'Ghent': 'BE',
      'Gomel': 'BY',
      'Gothenburg': 'SE',
      'Graz': 'AT',
      'Grodno': 'BY',
      'Guangzhou': 'CN',
      'Gwangju': 'KR',
      'Hamburg': 'DE',
      'Hangzhou': 'CN',
      'Hanover': 'DE',
      'Hat Yai': 'TH',
      'Helsinki': 'FI',
      'Incheon': 'KR',
      'Innsbruck': 'AT',
      'Ipoh': 'MY',
      'Jeju': 'KR',
      'Kharkiv': 'UA',
      'Khon Kaen': 'TH',
      'Krakow': 'PL',
      'Kuching': 'MY',
      'Kyiv': 'UA',
      'Kyoto': 'JP',
      'Leipzig': 'DE',
      'Limerick': 'IE',
      'Lisbon': 'PT',
      'Lviv': 'UA',
      'Madrid': 'ES',
      'Malacca': 'MY',
      'Malmo': 'SE',
      'Milan': 'IT',
      'Minsk': 'BY',
      'Mogilev': 'BY',
      'Munich': 'DE',
      'Nakhon Ratchasima': 'TH',
      'Nanjing': 'CN',
      'Naples': 'IT',
      'Narva': 'EE',
      'Nuremberg': 'DE',
      'Odense': 'DK',
      'Odesa': 'UA',
      'Osaka': 'JP',
      'Oslo': 'NO',
      'Ostrava': 'CZ',
      'Oulu': 'FI',
      'Parnu': 'EE',
      'Pattaya': 'TH',
      'Pecs': 'HU',
      'Phuket': 'TH',
      'Plzen': 'CZ',
      'Porto': 'PT',
      'Poznan': 'PL',
      'Prague': 'CZ',
      'Qingdao': 'CN',
      'Salzburg': 'AT',
      'Seoul': 'KR',
      'Seville': 'ES',
      'Shanghai': 'CN',
      'Shenzhen': 'CN',
      'Stockholm': 'SE',
      'Stuttgart': 'DE',
      'Suwon': 'KR',
      'Szeged': 'HU',
      'Tallinn': 'EE',
      'Tampere': 'FI',
      'Tartu': 'EE',
      'Tianjin': 'CN',
      'Tromso': 'NO',
      'Trondheim': 'NO',
      'Turin': 'IT',
      'Turku': 'FI',
      'Uppsala': 'SE',
      'Valencia': 'ES',
      'Vienna': 'AT',
      'Vitebsk': 'BY',
      'Wroclaw': 'PL',
      'Wuhan': 'CN',
      'Xian': 'CN',
      'Zaporizhzhia': 'UA',
    };
    PEOPLE.forEach((p) => { p.cc = CITY_CC[p.city] || ''; });

    const REQUESTS = [
      { id: 'req-claire', person: 'claire', key: 'bio.claire' }
    ];

    const state = {
      lang: 'en',
      theme: 'light',
      langAuto: false,
      region: null,
      country: '',
      regionState: 'loading',
      units: 'km',
      tab: 'discover',
      segment: 'everyone',
      me: { name: '', age: '', place: '', gender: '', email: '', registered: false },
      pendingRegister: false,
      filters: { gender: 'all', ageMin: 18, ageMax: 40, distance: 50, verified: false },
      draft: null,
      decisions: {},
      deck: {},
      incoming: ['alina', 'olena', 'emma', 'darya', 'nina', 'kateryna', 'lucia', 'freya'],
      matches: ['claire'],
      threads: {
        claire: [
          { from: 'them', key: 'm.leo.1' },
          { from: 'me', key: 'm.leo.2' },
          { from: 'them', key: 'm.leo.3' }
        ]
      },
      thread: null,
      undo: null,
      online: {},
      safetyOnlyLiked: true,
      credits: 48,
      premium: false,
      sheet: null,
      drawer: false,
      faq: null,
      call: null,
      busy: false,
      scroll: {},
      quiz: null,
      quizAnswers: []
    };

    const app = document.getElementById('app');
    const main = document.getElementById('main');
    let toastTimer = 0;
    let callTimer = 0;
    let quizTimer = 0;
    let quizSeen = false;

    const QUIZ = {
      zh: {
        step: '第 {n} 题，共 5 题',
        close: '关闭',
        done: '已记下你的回答',
        nameTitle: '给 Vionai 账户起个名字',
        nameHint: '注册后就可以开始找人。',
        namePh: '你的名字',
        nameSave: '完成注册',
        q: [
          '你喜欢什么类型的女孩',
          '你之前使用过交友平台吗',
          '你是否现在是单身',
          '你想要寻找什么',
          '你愿意注册一个 Vionai 账户开始寻找合适的伴侣了吗'
        ],
        a: [
          ['温柔体贴', '活泼开朗', '独立自信', '成熟稳重'],
          ['用过，现在还在用', '用过，已经不用了', '没有用过', '只是来看看'],
          ['是，我单身', '不是', '刚结束一段关系', '先不想说'],
          ['尝试伴侣', '交友', '短期伴侣', '朋友'],
          ['愿意，现在注册', '愿意，先看看', '再考虑一下', '暂时不需要']
        ]
      },
      'zh-Hant': {
        step: '第 {n} 題，共 5 題',
        close: '關閉',
        done: '已記下你的回答',
        nameTitle: '給 Vionai 帳戶起個名字',
        nameHint: '註冊後就可以開始找人。',
        namePh: '你的名字',
        nameSave: '完成註冊',
        q: [
          '你喜歡什麼類型的女孩',
          '你之前使用過交友平台嗎',
          '你現在是否單身',
          '你想要尋找什麼',
          '你願意註冊一個 Vionai 帳戶開始尋找合適的伴侶了嗎'
        ],
        a: [
          ['溫柔體貼', '活潑開朗', '獨立自信', '成熟穩重'],
          ['用過，現在還在用', '用過，已經不用了', '沒有用過', '只是來看看'],
          ['是，我單身', '不是', '剛結束一段關係', '先不想說'],
          ['嘗試伴侶', '交友', '短期伴侶', '朋友'],
          ['願意，現在註冊', '願意，先看看', '再考慮一下', '暫時不需要']
        ]
      },
      en: {
        step: 'Question {n} of 5',
        close: 'Close',
        done: 'Your answers are saved',
        nameTitle: 'Name your Vionai account',
        nameHint: 'After this, you can start looking.',
        namePh: 'Your name',
        nameSave: 'Create account',
        q: [
          'What kind of woman do you like?',
          'Have you used a dating app before?',
          'Are you single right now?',
          'What are you looking for?',
          'Will you register a Vionai account and start looking for someone?'
        ],
        a: [
          ['Warm and considerate', 'Bright and outgoing', 'Independent and confident', 'Calm and mature'],
          ['Yes, and I still use one', 'Yes, but I stopped', 'No, never', 'I only came to look'],
          ['Yes, I am single', 'No', 'A relationship just ended', 'I would rather not say'],
          ['Try a relationship', 'Dating', 'A short-term partner', 'Friends'],
          ['Yes, register now', 'Yes, but let me look first', 'I need to think', 'Not right now']
        ]
      },
      ms: {
        step: 'Soalan {n} daripada 5',
        close: 'Tutup',
        done: 'Jawapan anda sudah disimpan',
        nameTitle: 'Namakan akaun Vionai anda',
        nameHint: 'Selepas ini anda boleh mula mencari.',
        namePh: 'Nama anda',
        nameSave: 'Daftar akaun',
        q: [
          'Anda suka jenis wanita yang bagaimana?',
          'Pernahkah anda guna platform janji temu?',
          'Adakah anda bujang sekarang?',
          'Anda mahu mencari apa?',
          'Adakah anda sedia daftar akaun Vionai untuk mula mencari pasangan yang sesuai?'
        ],
        a: [
          ['Lembut dan bertimbang rasa', 'Ceria dan terbuka', 'Berdikari dan yakin', 'Matang dan tenang'],
          ['Pernah, dan masih guna', 'Pernah, tetapi sudah berhenti', 'Tidak pernah', 'Hanya datang melihat'],
          ['Ya, saya bujang', 'Tidak', 'Baru tamat hubungan', 'Belum mahu ceritakan'],
          ['Cuba jadi pasangan', 'Berkawan', 'Pasangan jangka pendek', 'Rakan'],
          ['Sedia, daftar sekarang', 'Sedia, lihat dulu', 'Fikirkan lagi', 'Belum perlu']
        ]
      }
    };

    Object.assign(QUIZ, window.VIONAI_QUIZ || {});

    function quizPack() {
      return QUIZ[state.lang] || QUIZ.en;
    }

    const REG = {
      zh: { title: '注册 Vionai 账户', registered: '已注册', hint: '注册后，这些资料会显示在个人页。', name: '名字', age: '年龄', place: '国家/城市', gender: '性别', email: '邮箱', woman: '女', man: '男', save: '完成注册', need: '请把每一项填完整', ageErr: '年龄需满 21 岁', mailErr: '请填写有效邮箱', placePh: '城市，国家' },
      'zh-Hant': { title: '註冊 Vionai 帳戶', registered: '已註冊', hint: '註冊後，這些資料會顯示在個人頁。', name: '名字', age: '年齡', place: '國家/城市', gender: '性別', email: '郵箱', woman: '女', man: '男', save: '完成註冊', need: '請把每一項填完整', ageErr: '年齡需滿 21 歲', mailErr: '請填寫有效郵箱', placePh: '城市，國家' },
      en: { title: 'Create your Vionai account', registered: 'Registered', hint: 'After you register, this appears on your profile.', name: 'Name', age: 'Age', place: 'Country / city', gender: 'Gender', email: 'Email', woman: 'Woman', man: 'Man', save: 'Create account', need: 'Fill in every field', ageErr: 'You need to be 21 or older', mailErr: 'Enter a valid email', placePh: 'City, country' },
      ms: { title: 'Daftar akaun Vionai', registered: 'Sudah didaftar', hint: 'Selepas daftar, maklumat ini dipaparkan di profil.', name: 'Nama', age: 'Umur', place: 'Negara / bandar', gender: 'Jantina', email: 'E-mel', woman: 'Wanita', man: 'Lelaki', save: 'Daftar akaun', need: 'Isi setiap ruangan', ageErr: 'Umur mestilah 21 tahun ke atas', mailErr: 'Masukkan e-mel yang sah', placePh: 'Bandar, negara' }
    };

    Object.assign(REG, window.VIONAI_REG || {});

    function regCopy() {
      return REG[state.lang] || REG.en;
    }

    function blankMe(name) {
      return { name: name || '', age: '', place: '', gender: '', email: '', registered: false };
    }

    function normalizeMe(raw) {
      const age = Number(raw && raw.age);
      const gender = raw && (raw.gender === 'm' || raw.gender === 'f') ? raw.gender : '';
      return {
        name: String(raw && raw.name || '').trim().slice(0, 24),
        age: Number.isInteger(age) ? age : '',
        place: String(raw && raw.place || '').trim().slice(0, 48),
        gender,
        email: String(raw && raw.email || '').trim().slice(0, 80),
        registered: !!(raw && raw.registered),
        avatar: typeof (raw && raw.avatar) === 'string' ? raw.avatar : ''
      };
    }

    function registrationForm() {
      const c = regCopy();
      const me = state.me.registered ? state.me : blankMe();
      const field = (id, label, control) => `<label class="mt-3 block text-[12px] font-bold text-mute" for="${id}">${esc(label)}</label>${control}`;
      return `<p class="text-[13px] text-mute mt-1">${esc(c.hint)}</p>
        <p id="reg-error" class="mt-2 min-h-[1rem] text-[12px] font-bold text-rose-600"></p>
        ${field('reg-name', c.name, `<input id="reg-name" maxlength="24" value="${esc(me.name)}" autocomplete="name" class="mt-1 h-11 w-full rounded-2xl border border-line bg-white px-3 text-[15px] font-semibold text-ink">`)}
        ${field('reg-age', c.age, `<input id="reg-age" type="number" inputmode="numeric" min="21" max="80" value="${me.age === '' ? '' : esc(me.age)}" class="mt-1 h-11 w-full rounded-2xl border border-line bg-white px-3 text-[15px] font-semibold text-ink">`)}
        ${field('reg-place', c.place, `<input id="reg-place" maxlength="48" value="${esc(me.place)}" placeholder="${esc(c.placePh)}" class="mt-1 h-11 w-full rounded-2xl border border-line bg-white px-3 text-[15px] font-semibold text-ink">`)}
        ${field('reg-gender', c.gender, `<select id="reg-gender" class="mt-1 h-11 w-full rounded-2xl border border-line bg-white px-3 text-[15px] font-semibold text-ink"><option value="">${esc(c.gender)}</option><option value="f" ${me.gender === 'f' ? 'selected' : ''}>${esc(c.woman)}</option><option value="m" ${me.gender === 'm' ? 'selected' : ''}>${esc(c.man)}</option></select>`)}
        ${field('reg-email', c.email, `<input id="reg-email" type="email" maxlength="80" value="${esc(me.email)}" autocomplete="email" class="mt-1 h-11 w-full rounded-2xl border border-line bg-white px-3 text-[15px] font-semibold text-ink">`)}
        <button type="button" data-action="save-register" class="mt-4 h-12 w-full rounded-full grad text-white font-extrabold">${esc(c.save)}</button>`;
    }

    function renderQuiz() {
      const host = document.getElementById('quiz');
      if (!host) return;
      const pack = quizPack();
      if (state.quiz == null || state.tab !== 'discover') {
        host.innerHTML = '';
        return;
      }
      const letters = ['A', 'B', 'C', 'D'];
      let body = '';
      if (state.quiz === 'name') {
        body = registrationForm();
      } else {
        const i = state.quiz;
        body = `<p class="mt-3 text-[18px] font-extrabold leading-snug">${esc(pack.q[i])}</p>
          <div class="mt-4 grid gap-2">
            ${pack.a[i].map((label, n) => `<button type="button" data-action="quiz" data-pick="${n}" class="flex items-center gap-3 rounded-2xl border border-line bg-white px-3 py-3 text-left">
              <span class="grid h-8 w-8 shrink-0 place-items-center rounded-full grad text-[13px] font-extrabold text-white">${letters[n]}</span>
              <span class="text-[14px] font-bold text-ink">${esc(label)}</span>
            </button>`).join('')}
          </div>`;
      }
      const title = state.quiz === 'name' ? pack.nameTitle : pack.q[state.quiz];
      const step = state.quiz === 'name' ? '' : `<p class="text-[12px] font-bold text-brand">${esc(pack.step.replace('{n}', String(state.quiz + 1)))}</p>`;
      host.innerHTML = `<div class="quiz-bg">
        <section class="quiz-card w-full rounded-[28px] bg-white p-4 shadow-card" role="dialog" aria-modal="true" aria-label="${esc(title)}">
          ${step}
          ${body}
        </section>
      </div>`;
    }

    function hasAccount() {
      if (state.me && state.me.registered) return true;
      const book = accountBook();
      if (state.ip && book[state.ip] && book[state.ip].registered) return true;
      return !!(book._pending && book._pending.registered);
    }

    function finishQuiz() {
      state.quiz = null;
      quizSeen = true;
      renderQuiz();
      toast(quizPack().done);
      requestAnimationFrame(() => refreshShownPhotos());
    }

    let introFinished = false;
    let introStarted = false;

    function armQuiz() {
      if (entryPhase !== 'home') return;
      if (!introFinished || document.getElementById('intro')) return;
      if (hasAccount()) {
        quizSeen = true;
        if (quizTimer) { clearTimeout(quizTimer); quizTimer = 0; }
        if (state.quiz != null) { state.quiz = null; renderQuiz(); }
        return;
      }
      if (quizSeen || state.quiz != null || quizTimer) return;
      if (state.tab !== 'discover' || state.sheet || state.drawer || state.call) return;
      quizTimer = setTimeout(() => {
        quizTimer = 0;
        if (hasAccount() || quizSeen || state.quiz != null) return;
        if (state.tab !== 'discover' || state.sheet || state.drawer || state.call) {
          armQuiz();
          return;
        }
        quizSeen = true;
        state.quiz = 0;
        state.quizAnswers = [];
        renderQuiz();
      }, 5000);
    }

    function supported(code) {
      return LANGS.some((l) => l.id === code) ? code : 'en';
    }

    function languageForCountry(cc) {
      const mapped = COUNTRY_LANG[String(cc || '').toUpperCase()];
      return mapped ? supported(mapped) : 'en';
    }

    function langBook() {
      try { return JSON.parse(localStorage.getItem('vionai-lang-ip') || '{}'); } catch (err) { return {}; }
    }

    function writeLangBook(book) {
      try { localStorage.setItem('vionai-lang-ip', JSON.stringify(book)); } catch (err) { /* private mode */ }
    }

    function readLangVisit() {
      try { return JSON.parse(localStorage.getItem('vionai-lang-visit') || 'null'); } catch (err) { return null; }
    }

    function markLangVisit() {
      const prev = readLangVisit() || {};
      prev.at = Date.now();
      try { localStorage.setItem('vionai-lang-visit', JSON.stringify(prev)); } catch (err) { /* private mode */ }
    }

    function beginLangVisit() {
      let refreshed = false;
      try { refreshed = sessionStorage.getItem('vionai-left') === '1'; } catch (err) { refreshed = false; }
      try { sessionStorage.removeItem('vionai-left'); } catch (err) { /* private mode */ }
      const prev = readLangVisit();
      const tabs = Number(localStorage.getItem('vionai-tabs') || 0);
      const stale = !prev || !prev.at || Date.now() - prev.at > 120000;
      if (!refreshed && (tabs <= 0 || stale || localStorage.getItem('vionai-lang-closed') === '1')) {
        try { localStorage.removeItem('vionai-lang-ip'); } catch (err) { /* private mode */ }
        try { localStorage.removeItem('vionai-lang-sync'); } catch (err) { /* private mode */ }
      }
      try { localStorage.removeItem('vionai-lang-closed'); } catch (err) { /* private mode */ }
      try { localStorage.setItem('vionai-tabs', String((stale ? 0 : Math.max(0, tabs)) + 1)); } catch (err) { /* private mode */ }
      markLangVisit();
    }

    window.addEventListener('pagehide', () => {
      try { sessionStorage.setItem('vionai-left', '1'); } catch (err) { /* private mode */ }
      const n = Math.max(0, Number(localStorage.getItem('vionai-tabs') || 1) - 1);
      try { localStorage.setItem('vionai-tabs', String(n)); } catch (err) { /* private mode */ }
      if (n === 0) {
        try { localStorage.setItem('vionai-lang-closed', '1'); } catch (err) { /* private mode */ }
      }
      markLangVisit();
    });

    function rememberManualLang(code) {
      const lang = supported(code);
      const book = langBook();
      if (state.ip) {
        book[state.ip] = lang;
        delete book._pending;
        delete book._pendingIp;
      } else {
        book._pending = lang;
      }
      writeLangBook(book);
      state.lang = lang;
      state.langAuto = false;
      publishLang();
    }

    function languageForThisIp(cc) {
      const book = langBook();
      if (state.ip && typeof book[state.ip] === 'string') return supported(book[state.ip]);
      if (state.ip && typeof book._pending === 'string' && (!book._pendingIp || book._pendingIp === state.ip)) {
        book[state.ip] = supported(book._pending);
        delete book._pending;
        delete book._pendingIp;
        writeLangBook(book);
        return book[state.ip];
      }
      return languageForCountry(cc);
    }

    function fromNavigator() {
      const n = (navigator.language || 'en').toLowerCase();
      if (n.startsWith('zh')) return (n.includes('hant') || n.includes('-tw') || n.includes('-hk') || n.includes('-mo')) ? 'zh-Hant' : 'zh';
      if (n.startsWith('fil') || n === 'tl' || n.startsWith('tl-')) return 'fil';
      if (n.startsWith('nb') || n.startsWith('nn') || n.startsWith('no')) return 'no';
      return supported(n.slice(0, 2));
    }

    const COPY = {
      en: { 'job.lina': 'Stylist', 'job.claire': 'Editor', 'job.noor': 'Gallerist', 'job.iris': 'Florist', 'bio.lina': 'Builds quiet looks, then walks until the light goes.', 'bio.claire': 'Edits essays and keeps Friday evenings open.', 'bio.noor': 'Hangs small shows and stays for the last room.', 'bio.iris': 'Arranges flowers people actually keep.' },
      zh: { 'job.lina': '造型师', 'job.claire': '编辑', 'job.noor': '画廊主理', 'job.iris': '花艺师', 'bio.lina': '做安静的造型，然后散步到天黑。', 'bio.claire': '改文章，把周五晚上空出来。', 'bio.noor': '布置小型展览，并在最后一间厅多留一会儿。', 'bio.iris': '插一些会被人留下的花。' },
      es: { 'job.lina': 'Estilista', 'job.claire': 'Editora', 'job.noor': 'Galerista', 'job.iris': 'Florista', 'bio.lina': 'Arma looks tranquilos y camina hasta que se va la luz.', 'bio.claire': 'Edita ensayos y deja libres los viernes.', 'bio.noor': 'Cuelga muestras pequeñas y se queda en la última sala.', 'bio.iris': 'Arregla flores que la gente de verdad conserva.' },
      fr: { 'job.lina': 'Styliste', 'job.claire': 'Éditrice', 'job.noor': 'Galeriste', 'job.iris': 'Fleuriste', 'bio.lina': 'Compose des looks calmes, puis marche jusqu’au soir.', 'bio.claire': 'Édite des essais et garde ses vendredis libres.', 'bio.noor': 'Accroche de petites expos et reste dans la dernière salle.', 'bio.iris': 'Compose des bouquets que l’on garde vraiment.' },
      de: { 'job.lina': 'Stylistin', 'job.claire': 'Lektorin', 'job.noor': 'Galeristin', 'job.iris': 'Floristin', 'bio.lina': 'Baut ruhige Looks und geht, bis das Licht weg ist.', 'bio.claire': 'Lektoriert Essays und hält den Freitag frei.', 'bio.noor': 'Hängt kleine Ausstellungen und bleibt im letzten Raum.', 'bio.iris': 'Bindet Blumen, die jemand wirklich behält.' },
      pt: { 'job.lina': 'Estilista', 'job.claire': 'Editora', 'job.noor': 'Galerista', 'job.iris': 'Florista', 'bio.lina': 'Monta looks calmos e caminha até a luz ir embora.', 'bio.claire': 'Edita ensaios e deixa a sexta livre.', 'bio.noor': 'Monta mostras pequenas e fica na última sala.', 'bio.iris': 'Arranja flores que as pessoas realmente guardam.' },
      ja: { 'job.lina': 'スタイリスト', 'job.claire': '編集者', 'job.noor': 'ギャラリー主宰', 'job.iris': 'フラワーデザイナー', 'bio.lina': '静かなスタイリングのあと、暗くなるまで歩きます。', 'bio.claire': '文章を直し、金曜の夜は空けています。', 'bio.noor': '小さな展示を掛け、最後の部屋に残ります。', 'bio.iris': '残したくなる花を活けています。' },
      ko: { 'job.lina': '스타일리스트', 'job.claire': '편집자', 'job.noor': '갤러리 운영', 'job.iris': '플로리스트', 'bio.lina': '차분한 스타일을 만들고, 해가 질 때까지 걷습니다.', 'bio.claire': '글을 다듬고 금요일 저녁은 비워 둡니다.', 'bio.noor': '작은 전시를 걸고 마지막 방에 남습니다.', 'bio.iris': '사람들이 실제로 두는 꽃을 꽂습니다.' }
    };

    function t(key, vars) {
      const lang = state.lang;
      const localized = Object.assign({}, COPY[lang] || {}, MORE[lang] || {}, LEAD[lang] || {}, (ROSTER[lang] || {}), I18N[lang] || {});
      const fallback = Object.assign({}, COPY.en, MORE.en, LEAD.en, ROSTER.en, I18N.en);
      let str = localized[key] ?? fallback[key] ?? key;
      if (vars) str = str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
      return str;
    }

    const UI = {
      en: { name: 'Name', save: 'Save', online: 'Online', near: 'Nearby now', explore: 'Keep looking' },
      zh: { name: '名字', save: '保存', online: '在线', near: '此刻附近', explore: '继续看看' },
      es: { name: 'Nombre', save: 'Guardar', online: 'En línea', near: 'Cerca ahora', explore: 'Sigue mirando' },
      fr: { name: 'Nom', save: 'Enregistrer', online: 'En ligne', near: 'Tout près', explore: 'Continuer' },
      de: { name: 'Name', save: 'Speichern', online: 'Online', near: 'Gerade nah', explore: 'Weitersehen' },
      pt: { name: 'Nome', save: 'Guardar', online: 'Online', near: 'Perto agora', explore: 'Continuar a ver' },
      ja: { name: '名前', save: '保存', online: 'オンライン', near: 'いま近く', explore: 'もっと見る' },
      ko: { name: '이름', save: '저장', online: '온라인', near: '지금 근처', explore: '더 보기' }
    };

    function installExtra() {
      const packs = window.VIONAI_EXTRA || [];
      packs.forEach((pack) => {
        if (!LANGS.some((lang) => lang.id === pack.id)) {
          LANGS.push({ id: pack.id, label: pack.label, short: pack.short, rtl: !!pack.rtl, en: pack.en, zh: pack.zh });
        }
        I18N[pack.id] = pack.s;
        UI[pack.id] = pack.ui;
        Object.keys(pack.tags || {}).forEach((k) => {
          if (TAGS[k]) TAGS[k][pack.id] = pack.tags[k];
        });
        if (pack.cc) Object.assign(COUNTRY_LANG, pack.cc);
      });
      lockCountryLang();
    }
    installExtra();

    function lockCountryLang() {
      Object.assign(COUNTRY_LANG, {
        CN: 'zh', TW: 'zh-Hant', HK: 'zh-Hant', MO: 'zh-Hant',
        SG: 'en', IN: 'en', LK: 'en', PH: 'fil',
        MY: 'ms', BN: 'ms',
        UA: 'uk', RU: 'ru', BY: 'be', KZ: 'kk', KG: 'ky', TJ: 'tg',
        SK: 'sk', SI: 'en', HR: 'hr', RS: 'sr', ME: 'sr', BA: 'bs', AL: 'sq', XK: 'sq', MK: 'en',
        LT: 'lt', LV: 'lv', EE: 'et', IS: 'is', GE: 'ka', AM: 'hy', AZ: 'az', UZ: 'uz', TM: 'tk', MN: 'mn', MT: 'mt',
        BE: 'fr', CH: 'de', LI: 'de', LU: 'fr', MC: 'fr', AF: 'fa',
        NG: 'en', GH: 'en', ZW: 'en', ZM: 'en', BW: 'en', NA: 'en', SL: 'en', LR: 'en', GM: 'en', MW: 'en', SZ: 'en', LS: 'en', FJ: 'en', PG: 'en', JM: 'en', TT: 'en', BB: 'en', BS: 'en', BZ: 'en', GY: 'en',
        SN: 'fr', CI: 'fr', ML: 'fr', BF: 'fr', NE: 'fr', TD: 'fr', TG: 'fr', BJ: 'fr', GA: 'fr', CG: 'fr', CD: 'fr', MG: 'fr', GN: 'fr', HT: 'fr', CM: 'fr', DJ: 'fr', KM: 'fr', CF: 'fr', BI: 'fr',
        CV: 'pt', GW: 'pt', ST: 'pt', TL: 'pt',
        CU: 'es', HN: 'es', NI: 'es', SV: 'es', PY: 'es', PR: 'es', GQ: 'es',
        VA: 'it', SR: 'nl', AW: 'nl', MR: 'ar'
      });
    }

    const MORE = {
      en: { 'job.alina': 'Architect', 'job.elena': 'Translator', 'job.emma': 'Producer', 'job.yuna': 'Designer', 'bio.alina': 'Draws calm rooms and keeps the evenings slow.', 'bio.elena': 'Translates novels and reads on the tram.', 'bio.emma': 'Makes small films and likes a late gallery.', 'bio.yuna': 'Designs objects people reach for every day.' },
      zh: { 'job.alina': '建筑师', 'job.elena': '译者', 'job.emma': '制片', 'job.yuna': '设计师', 'bio.alina': '画安静的房间，把晚上过得慢一点。', 'bio.elena': '翻译小说，在电车上读书。', 'bio.emma': '做小型影像，喜欢很晚的画廊。', 'bio.yuna': '设计每天都会被拿起来的物件。' },
      es: { 'job.alina': 'Arquitecta', 'job.elena': 'Traductora', 'job.emma': 'Productora', 'job.yuna': 'Diseñadora', 'bio.alina': 'Dibuja estancias tranquilas y alarga las tardes.', 'bio.elena': 'Traduce novelas y lee en el tranvía.', 'bio.emma': 'Hace piezas breves y se queda en la galería.', 'bio.yuna': 'Diseña objetos que la gente usa cada día.' },
      fr: { 'job.alina': 'Architecte', 'job.elena': 'Traductrice', 'job.emma': 'Productrice', 'job.yuna': 'Designeuse', 'bio.alina': 'Dessine des pièces calmes et ralentit le soir.', 'bio.elena': 'Traduit des romans et lit dans le tram.', 'bio.emma': 'Fait de petits films et aime les galeries tardives.', 'bio.yuna': 'Conçoit des objets que l’on prend chaque jour.' },
      de: { 'job.alina': 'Architektin', 'job.elena': 'Übersetzerin', 'job.emma': 'Produzentin', 'job.yuna': 'Designerin', 'bio.alina': 'Zeichnet ruhige Räume und lässt den Abend langsam.', 'bio.elena': 'Übersetzt Romane und liest in der Bahn.', 'bio.emma': 'Macht kleine Filme und bleibt lange in Galerien.', 'bio.yuna': 'Gestaltet Dinge, die man jeden Tag in die Hand nimmt.' },
      pt: { 'job.alina': 'Arquiteta', 'job.elena': 'Tradutora', 'job.emma': 'Produtora', 'job.yuna': 'Designer', 'bio.alina': 'Desenha salas calmas e deixa a noite devagar.', 'bio.elena': 'Traduz romances e lê no elétrico.', 'bio.emma': 'Faz filmes curtos e fica na galeria até tarde.', 'bio.yuna': 'Desenha objetos que as pessoas usam todos os dias.' },
      ja: { 'job.alina': '建築家', 'job.elena': '翻訳者', 'job.emma': 'プロデューサー', 'job.yuna': 'デザイナー', 'bio.alina': '静かな部屋を描き、夜をゆっくり過ごします。', 'bio.elena': '小説を訳し、路面電車で本を読みます。', 'bio.emma': '小さな映像を作り、遅い時間のギャラリーが好きです。', 'bio.yuna': '毎日手に取るものをデザインしています。' },
      ko: { 'job.alina': '건축가', 'job.elena': '번역가', 'job.emma': '프로듀서', 'job.yuna': '디자이너', 'bio.alina': '고요한 방을 그리고, 저녁을 천천히 보냅니다.', 'bio.elena': '소설을 옮기고 전차에서 책을 읽습니다.', 'bio.emma': '짧은 영상을 만들고 늦은 갤러리를 좋아합니다.', 'bio.yuna': '매일 손에 잡히는 물건을 디자인합니다.' }
    };

    const LEAD = {
      en: { 'job.olena': 'Journalist', 'job.darya': 'Designer', 'job.ayna': 'Teacher', 'job.madina': 'Curator', 'bio.olena': 'Writes city notes and keeps Sundays unplanned.', 'bio.darya': 'Designs quiet posters and long coffee breaks.', 'bio.ayna': 'Teaches literature and walks after class.', 'bio.madina': 'Looks after a small collection of photographs.' },
      zh: { 'job.olena': '记者', 'job.darya': '设计师', 'job.ayna': '教师', 'job.madina': '策展人', 'bio.olena': '写城市笔记，周日不安排计划。', 'bio.darya': '做安静的海报，也留很长的咖啡时间。', 'bio.ayna': '教文学，下课后散步。', 'bio.madina': '照看一小批摄影收藏。' },
      es: { 'job.olena': 'Periodista', 'job.darya': 'Diseñadora', 'job.ayna': 'Profesora', 'job.madina': 'Curadora', 'bio.olena': 'Escribe notas de ciudad y deja el domingo libre.', 'bio.darya': 'Diseña carteles tranquilos y alarga el café.', 'bio.ayna': 'Enseña literatura y camina después de clase.', 'bio.madina': 'Cuida una pequeña colección de fotografías.' },
      fr: { 'job.olena': 'Journaliste', 'job.darya': 'Designeuse', 'job.ayna': 'Enseignante', 'job.madina': 'Conservatrice', 'bio.olena': 'Écrit sur la ville et laisse le dimanche libre.', 'bio.darya': 'Dessine des affiches calmes et allonge le café.', 'bio.ayna': 'Enseigne la littérature et marche après les cours.', 'bio.madina': 'Veille sur une petite collection de photos.' },
      de: { 'job.olena': 'Journalistin', 'job.darya': 'Designerin', 'job.ayna': 'Lehrerin', 'job.madina': 'Kuratorin', 'bio.olena': 'Schreibt über die Stadt und lässt den Sonntag offen.', 'bio.darya': 'Gestaltet ruhige Plakate und lange Kaffeepausen.', 'bio.ayna': 'Unterrichtet Literatur und geht nach der Stunde spazieren.', 'bio.madina': 'Betreut eine kleine Fotosammlung.' },
      pt: { 'job.olena': 'Jornalista', 'job.darya': 'Designer', 'job.ayna': 'Professora', 'job.madina': 'Curadora', 'bio.olena': 'Escreve sobre a cidade e deixa o domingo livre.', 'bio.darya': 'Faz cartazes calmos e alonga o café.', 'bio.ayna': 'Ensina literatura e caminha depois da aula.', 'bio.madina': 'Cuida de uma pequena coleção de fotografias.' },
      ja: { 'job.olena': '記者', 'job.darya': 'デザイナー', 'job.ayna': '教師', 'job.madina': 'キュレーター', 'bio.olena': '街のノートを書き、日曜は予定を入れません。', 'bio.darya': '静かなポスターを作り、コーヒーの時間を長くします。', 'bio.ayna': '文学を教え、授業のあと散歩します。', 'bio.madina': '小さな写真コレクションを見ています。' },
      ko: { 'job.olena': '기자', 'job.darya': '디자이너', 'job.ayna': '교사', 'job.madina': '큐레이터', 'bio.olena': '도시에 대한 글을 쓰고, 일요일은 비워 둡니다.', 'bio.darya': '차분한 포스터를 만들고 커피 시간을 길게 둡니다.', 'bio.ayna': '문학을 가르치고 수업 뒤에 걷습니다.', 'bio.madina': '작은 사진 컬렉션을 돌봅니다.' }
    };

    const ROSTER = {
      en: {
        'job.nina': 'Cellist', 'bio.nina': 'Plays in small rooms and walks home along the river.',
        'job.isla': 'Set designer', 'bio.isla': 'Builds small stages and stays for the last cue.',
        'job.kateryna': 'Photographer', 'bio.kateryna': 'Shoots street corners and late trains.',
        'job.freya': 'Guide', 'bio.freya': 'Leads short hikes and cooks soup after.',
        'job.amelie': 'Baker', 'bio.amelie': 'Starts the ovens early and keeps Sundays slow.',
        'job.greta': 'Pianist', 'bio.greta': 'Practices in the morning and reads scores on the tram.',
        'job.leyla': 'Librarian', 'bio.leyla': 'Keeps a quiet reading room and walks home at dusk.',
        'job.zarina': 'Archivist', 'bio.zarina': 'Sorts old photographs and likes a long lunch.',
        'job.polina': 'Illustrator', 'bio.polina': 'Draws posters and cycles when the light is good.',
        'job.chloe': 'Radio host', 'bio.chloe': 'Records late shows and walks the long way home.',
        'job.lucia': 'Restorer', 'bio.lucia': 'Cleans old frames and stays for the evening light.',
        'job.anastasia': 'Dancer', 'bio.anastasia': 'Rehearses in the afternoon and walks the seafront after.',
        'job.marie': 'Art director', 'bio.marie': 'Plans quiet campaigns and keeps Friday evenings open.',
        'job.svetlana': 'Professor', 'bio.svetlana': 'Teaches history and leaves Fridays unplanned.',
        'job.hanna': 'Textile designer', 'bio.hanna': 'Weaves quiet patterns and walks the harbor.',
        'job.ingrid': 'Pastry cook', 'bio.ingrid': 'Bakes morning bread and bikes to the harbor.',
        'job.adam': 'Editor', 'bio.adam': 'Edits essays and reads on the train.',
        'job.mark': 'Engineer', 'bio.mark': 'Builds small instruments and listens more than he talks.',
        'job.james': 'Barrister', 'bio.james': 'Reads briefs in the morning and walks the river after court.',
        'job.julien': 'Chef', 'bio.julien': 'Cooks a short menu and shops the market before service.',
        'job.marco': 'Photographer', 'bio.marco': 'Shoots evening streets and stays for the last light.',
        'job.dmitri': 'Engineer', 'bio.dmitri': 'Designs small bridges and skates when the river freezes.',
        'job.andriy': 'Designer', 'bio.andriy': 'Draws quiet posters and cycles across the city.',
        'job.erik': 'Musician', 'bio.erik': 'Plays guitar in small rooms and walks the harbor.',
        'job.lucas': 'Producer', 'bio.lucas': 'Makes short films and likes a late coffee.',
        'job.kenji': 'Product designer', 'bio.kenji': 'Designs everyday tools and walks home after dark.',
        'job.omar': 'Consultant', 'bio.omar': 'Plans calm projects and swims before work.',
        'job.emre': 'Teacher', 'bio.emre': 'Teaches history and walks the waterfront after class.',
        'job.liam': 'Coach', 'bio.liam': 'Trains runners at dawn and cooks a big breakfast.',
        'job.sean': 'Writer', 'bio.sean': 'Writes short pieces and reads on the bus.',
        'job.mila': 'Florist', 'bio.mila': 'Arranges small bunches and walks home through the old town.',
        'job.klara': 'Barista', 'bio.klara': 'Opens the cafe early and sketches between orders.',
        'job.nargiza': 'Teacher', 'bio.nargiza': 'Teaches reading and walks home before dark.',
        'job.tanya': 'Nurse', 'bio.tanya': 'Works the day shift and cooks a simple dinner.',
        'job.nadia': 'Editor', 'bio.nadia': 'Edits essays and keeps Sundays unplanned.',
        'job.vera': 'Accountant', 'bio.vera': 'Closes the books and walks the river after work.',
        'job.irina': 'Translator', 'bio.irina': 'Translates novels and reads on the metro.',
        'job.oksana': 'Pharmacist', 'bio.oksana': 'Keeps the counter calm and walks home at dusk.',
        'job.elina': 'Architect', 'bio.elina': 'Draws quiet houses and walks the harbor on Fridays.',
        'job.aisyah': 'Designer', 'bio.aisyah': 'Designs small posters and walks home through the city.',
        'job.nurul': 'Teacher', 'bio.nurul': 'Teaches the morning class and stops for tea after.',
        'job.meiling': 'Nurse', 'bio.meiling': 'Works the ward and keeps evenings quiet.',
        'job.divya': 'Accountant', 'bio.divya': 'Closes the books and walks under the trees.',
        'job.farah': 'Barista', 'bio.farah': 'Opens the shop early and sketches on the break.',
        'job.liyana': 'Pharmacist', 'bio.liyana': 'Keeps the counter steady and walks home at dusk.',
        'job.yasmin': 'Florist', 'bio.yasmin': 'Ties small bunches and walks by the river.',
        'job.intan': 'Editor', 'bio.intan': 'Edits stories and watches the water on Fridays.',
        'job.huda': 'Nurse', 'bio.huda': 'Works the morning ward and walks home after.',
        'job.syafiqah': 'Designer', 'bio.syafiqah': 'Designs small campaigns and keeps Fridays light.',
        'job.peiying': 'Editor', 'bio.peiying': 'Edits features and reads on the train.',
        'job.amira': 'Teacher', 'bio.amira': 'Teaches the early class and stops for tea.',
        'job.kavitha': 'Pharmacist', 'bio.kavitha': 'Keeps the counter calm and walks the coast after.',
        'job.nadiah': 'Barista', 'bio.nadiah': 'Opens the shop and sketches between orders.',
        'job.suzanne': 'Accountant', 'bio.suzanne': 'Closes the books and keeps evenings quiet.',
        'job.balqis': 'Florist', 'bio.balqis': 'Ties small bunches at the morning market.',
        'job.fatimah': 'Architect', 'bio.fatimah': 'Draws quiet houses and walks the lake path.',
        'job.jiawen': 'Barista', 'bio.jiawen': 'Pulls coffee and walks the town after close.',
        'job.rashida': 'Teacher', 'bio.rashida': 'Teaches literature and keeps Sundays slow.',
        'job.wani': 'Translator', 'bio.wani': 'Translates short pieces and rides the ferry home.',
        'job.zalika': 'Stylist', 'bio.zalika': 'Styles evening looks and stays out after dark.',
        'job.soraya': 'Host', 'bio.soraya': 'Hosts private dinners and loves a late city drive.',
        'job.elaine': 'Model', 'bio.elaine': 'Shoots at night and walks home through the lights.',
        'job.huixin': 'Buyer', 'bio.huixin': 'Buys evening wear and keeps weekends spontaneous.',
        'job.sabrina': 'Photographer', 'bio.sabrina': 'Shoots in the sun and stays for one more frame.',
        'job.meiqi': 'Creator', 'bio.meiqi': 'Films short clips and edits them late.',
        'job.annabel': 'Stylist', 'bio.annabel': 'Pulls outfits together and sends them before noon.',
        'job.poppy': 'Editor', 'bio.poppy': 'Edits culture pieces and walks home in the rain.',
        'job.hannahc': 'Designer', 'bio.hannahc': 'Designs posters and walks the harbor after.',
        'job.imogen': 'Host', 'bio.imogen': 'Hosts late suppers and knows the night buses.',
        'job.camille': 'Buyer', 'bio.camille': 'Buys clothes for a small shop and closes it herself.',
        'job.lea': 'Teacher', 'bio.lea': 'Teaches art and keeps the studio open late.',
        'job.ines': 'Stylist', 'bio.ines': 'Styles dinners and walks home along the river.',
        'job.rina': 'Model', 'bio.rina': 'Shoots at night and takes the last train.',
        'job.seoyeon': 'Creator', 'bio.seoyeon': 'Films city nights and edits until late.',
        'job.alisa': 'Host', 'bio.alisa': 'Hosts evening tables and walks home after the last guest.',
        'job.ruby': 'Grower', 'bio.ruby': 'Picks fruit in the morning and walks the rows after.',
        'job.paige': 'Stylist', 'bio.paige': 'Puts looks together and spends afternoons by the coast.',
        'job.brooke': 'Buyer', 'bio.brooke': 'Buys clothes for a small shop and films short clips at home.',
        'job.nora': 'Designer', 'bio.nora': 'Designs graphics and keeps evenings loose.',
        'job.tessa': 'Barista', 'bio.tessa': 'Opens the cafe and walks home in a bright hat.',
        'job.marina': 'Host', 'bio.marina': 'Hosts weekends and stays out after sunset.',
        'job.nuria': 'Guide', 'bio.nuria': 'Walks visitors through the old quarter at night.',
        'job.mali': 'Stylist', 'bio.mali': 'Styles street looks and crosses town on foot.',
        'job.lena': 'Editor', 'bio.lena': 'Edits culture notes and walks home after dark.',
        'job.mara': 'Designer', 'bio.mara': 'Designs posters and watches the harbor on Fridays.',
        'job.jana': 'Architect', 'bio.jana': 'Draws quiet rooms and keeps Sundays open.',
        'job.saskia': 'Buyer', 'bio.saskia': 'Buys clothes for a small shop and closes it herself.',
        'job.frieda': 'Teacher', 'bio.frieda': 'Teaches art and walks home through the park.',
        'job.pia': 'Stylist', 'bio.pia': 'Puts looks together and sends them before noon.',
        'job.helene': 'Translator', 'bio.helene': 'Translates essays and reads on the tram.',
        'job.lotta': 'Barista', 'bio.lotta': 'Opens the cafe and sketches between orders.',
        'job.annika': 'Host', 'bio.annika': 'Hosts late suppers and knows the night buses.',
        'job.nele': 'Photographer', 'bio.nele': 'Shoots brick streets and stays for one more frame.',
        'job.carla': 'Florist', 'bio.carla': 'Ties small bunches and walks the old town.',
        'job.mina': 'Nurse', 'bio.mina': 'Works the morning ward and keeps evenings quiet.',
        'job.yilin': 'Editor', 'bio.yilin': 'Edits features and likes a long tea.',
        'job.xue': 'Designer', 'bio.xue': 'Designs small campaigns and walks the hutongs.',
        'job.qian': 'Teacher', 'bio.qian': 'Teaches design and walks the lake after class.',
        'job.ruoxi': 'Buyer', 'bio.ruoxi': 'Buys evening wear and keeps weekends loose.',
        'job.mengyao': 'Photographer', 'bio.mengyao': 'Shoots night markets and edits late.',
        'job.lan': 'Stylist', 'bio.lan': 'Styles city looks and takes the last train.',
        'job.mio': 'Barista', 'bio.mio': 'Pulls coffee and walks the river after close.',
        'job.yuki': 'Guide', 'bio.yuki': 'Walks visitors through quiet streets.',
        'job.astrid': 'Architect', 'bio.astrid': 'Draws small apartments and bikes the waterfront.',
        'job.maja': 'Editor', 'bio.maja': 'Edits essays and keeps Fridays unplanned.',
        'job.elin': 'Designer', 'bio.elin': 'Designs posters and walks across the bridge.',
        'job.saga': 'Teacher', 'bio.saga': 'Teaches literature and reads on the train.',
        'job.beatriz': 'Stylist', 'bio.beatriz': 'Styles warm looks and rides the tram home.',
        'job.rita': 'Guide', 'bio.rita': 'Walks visitors along the river at dusk.',
        'job.inesp': 'Barista', 'bio.inesp': 'Opens the cafe and keeps a sketchbook.',
        'job.catarina': 'Host', 'bio.catarina': 'Hosts weekends and stays for the sunset.',
        'job.solveig': 'Photographer', 'bio.solveig': 'Shoots winter streets and walks home in the snow.',
        'job.thea': 'Florist', 'bio.thea': 'Ties bunches and watches the harbor.',
        'job.idun': 'Editor', 'bio.idun': 'Edits quiet essays and bikes after work.',
        'job.liv': 'Guide', 'bio.liv': 'Leads short walks when the light is blue.',
        'job.elsa': 'Translator', 'bio.elsa': 'Translates novels and rides the tram.',
        'job.lara': 'Barista', 'bio.lara': 'Pulls morning coffee and walks the river.',
        'job.marlene': 'Teacher', 'bio.marlene': 'Teaches music and keeps Sundays slow.',
        'job.sophiea': 'Guide', 'bio.sophiea': 'Leads city walks and cooks after.',
        'job.elise': 'Designer', 'bio.elise': 'Designs campaigns and keeps Friday light.',
        'job.noemie': 'Buyer', 'bio.noemie': 'Buys for a small shop and closes it herself.',
        'job.lien': 'Photographer', 'bio.lien': 'Shoots canals and stays for the last light.',
        'job.fien': 'Florist', 'bio.fien': 'Arranges small bunches in the morning.',
        'job.aino': 'Architect', 'bio.aino': 'Draws calm rooms and walks the harbor.',
        'job.saara': 'Editor', 'bio.saara': 'Edits stories and keeps evenings open.',
        'job.emmi': 'Designer', 'bio.emmi': 'Designs textiles and bikes home.',
        'job.pinja': 'Teacher', 'bio.pinja': 'Teaches and walks when the day is short.',
        'job.freja': 'Stylist', 'bio.freja': 'Styles simple looks and cycles after.',
        'job.idad': 'Barista', 'bio.idad': 'Opens early and reads on the break.',
        'job.mette': 'Nurse', 'bio.mette': 'Works the day shift and cooks a simple dinner.',
        'job.naja': 'Photographer', 'bio.naja': 'Shoots the harbor and walks home at dusk.',
        'job.tereza': 'Guide', 'bio.tereza': 'Walks visitors through the old town.',
        'job.barbora': 'Editor', 'bio.barbora': 'Edits essays and keeps Sundays free.',
        'job.nikola': 'Designer', 'bio.nikola': 'Designs posters and walks after work.',
        'job.adela': 'Teacher', 'bio.adela': 'Teaches history and likes a long lunch.',
        'job.zsofia': 'Translator', 'bio.zsofia': 'Translates short books and rides the tram.',
        'job.reka': 'Barista', 'bio.reka': 'Pulls coffee and sketches between orders.',
        'job.boglarka': 'Host', 'bio.boglarka': 'Hosts dinners and walks the river after.',
        'job.dorina': 'Florist', 'bio.dorina': 'Ties bunches and keeps the shop calm.',
        'job.katrin': 'Architect', 'bio.katrin': 'Draws old houses and walks the walls.',
        'job.liis': 'Editor', 'bio.liis': 'Edits campus stories and bikes home.',
        'job.maarja': 'Guide', 'bio.maarja': 'Walks the coast and keeps Fridays open.',
        'job.helina': 'Teacher', 'bio.helina': 'Teaches and walks home before dark.',
        'job.alba': 'Stylist', 'bio.alba': 'Styles city looks and stays out after sunset.',
        'job.mar': 'Photographer', 'bio.mar': 'Shoots evening streets and walks the port.',
        'job.claudia': 'Buyer', 'bio.claudia': 'Buys for a small shop and closes late.',
        'job.laia': 'Editor', 'bio.laia': 'Edits features and rides the tram home.',
        'job.giulia': 'Buyer', 'bio.giulia': 'Buys clothes and knows the night buses.',
        'job.chiara': 'Guide', 'bio.chiara': 'Walks visitors through quiet lanes.',
        'job.francesca': 'Host', 'bio.francesca': 'Hosts late tables and walks the seafront.',
        'job.beatrice': 'Architect', 'bio.beatrice': 'Draws small studios and keeps Sundays slow.',
        'job.zofia': 'Guide', 'bio.zofia': 'Walks the old town and reads after.',
        'job.kasia': 'Designer', 'bio.kasia': 'Designs posters and watches the harbor.',
        'job.magda': 'Editor', 'bio.magda': 'Edits essays and keeps evenings open.',
        'job.aga': 'Teacher', 'bio.aga': 'Teaches literature and walks home.',
        'job.aoife': 'Editor', 'bio.aoife': 'Edits short pieces and walks in the rain.',
        'job.niamh': 'Photographer', 'bio.niamh': 'Shoots the river and stays for one more frame.',
        'job.orla': 'Barista', 'bio.orla': 'Opens the cafe and walks the harbor after.',
        'job.maeve': 'Teacher', 'bio.maeve': 'Teaches and keeps Sundays unplanned.',
        'job.wei': 'Designer', 'bio.wei': 'Designs products and walks home after dark.',
        'job.haoz': 'Architect', 'bio.haoz': 'Draws quiet houses and reads on the subway.',
        'job.junli': 'Engineer', 'bio.junli': 'Builds small tools and cooks a late dinner.',
        'job.taow': 'Teacher', 'bio.taow': 'Teaches and stays for a long tea.',
        'job.mingz': 'Photographer', 'bio.mingz': 'Shoots the lake and edits at night.',
        'job.boli': 'Barista', 'bio.boli': 'Pulls coffee and walks the night market.',
        'job.kaix': 'Editor', 'bio.kaix': 'Edits essays and walks under the trees.',
        'job.pengh': 'Designer', 'bio.pengh': 'Designs posters and crosses the river after work.',
        'job.leis': 'Guide', 'bio.leis': 'Walks visitors along the old wall.',
        'job.dongm': 'Architect', 'bio.dongm': 'Draws hillside houses and rides home.',
        'job.fengh': 'Coach', 'bio.fengh': 'Trains in the morning and walks the seafront.',
        'job.yangg': 'Translator', 'bio.yangg': 'Translates manuals and keeps evenings quiet.',
        'job.minjae': 'Designer', 'bio.minjae': 'Designs objects and takes the last train.',
        'job.jihoon': 'Photographer', 'bio.jihoon': 'Shoots the harbor and walks home in the wind.',
        'job.seungwoo': 'Barista', 'bio.seungwoo': 'Opens early and reads between orders.',
        'job.hyunwoo': 'Editor', 'bio.hyunwoo': 'Edits features and bikes after work.',
        'job.taehyun': 'Engineer', 'bio.taehyun': 'Builds small devices and cooks simply.',
        'job.sungmin': 'Teacher', 'bio.sungmin': 'Teaches design and walks the market.',
        'job.dohyun': 'Architect', 'bio.dohyun': 'Draws calm rooms and walks the old walls.',
        'job.jaehyuk': 'Guide', 'bio.jaehyuk': 'Leads coastal walks and swims before work.',
        'job.hafiz': 'Designer', 'bio.hafiz': 'Designs posters and walks home through the city.',
        'job.azlan': 'Photographer', 'bio.azlan': 'Shoots street corners and stays for tea.',
        'job.danial': 'Barista', 'bio.danial': 'Opens the shop and sketches on the break.',
        'job.arif': 'Guide', 'bio.arif': 'Walks the river and keeps Fridays light.',
        'job.rizal': 'Teacher', 'bio.rizal': 'Teaches and watches the water after class.',
        'job.ikram': 'Editor', 'bio.ikram': 'Edits short pieces and walks the old town.',
        'job.farid': 'Buyer', 'bio.farid': 'Buys for a small shop and closes it himself.',
        'job.harith': 'Engineer', 'bio.harith': 'Builds small tools and cooks after work.',
        'job.niran': 'Designer', 'bio.niran': 'Designs night looks and crosses town on foot.',
        'job.kitti': 'Teacher', 'bio.kitti': 'Teaches and walks the old town after.',
        'job.somchai': 'Guide', 'bio.somchai': 'Leads short coastal walks, fully on the road.',
        'job.anan': 'Host', 'bio.anan': 'Hosts evenings and walks the promenade after.',
        'job.worawit': 'Barista', 'bio.worawit': 'Opens the cafe and reads on the break.',
        'job.pracha': 'Editor', 'bio.pracha': 'Edits local stories and keeps Sundays slow.',
        'job.thanapol': 'Photographer', 'bio.thanapol': 'Shoots morning mist and edits late.',
        'job.noppadon': 'Architect', 'bio.noppadon': 'Draws small houses and walks home.',
        'job.maksim': 'Designer', 'bio.maksim': 'Designs posters and walks the river after.',
        'job.igor': 'Engineer', 'bio.igor': 'Fixes small machines and reads after work.',
        'job.vladb': 'Barista', 'bio.vladb': 'Pulls coffee and cycles home.',
        'job.artyom': 'Teacher', 'bio.artyom': 'Teaches history and walks the old streets.',
        'job.olegb': 'Photographer', 'bio.olegb': 'Shoots grey streets and stays for one more frame.',
        'job.romanb': 'Editor', 'bio.romanb': 'Edits essays and keeps evenings quiet.',
        'job.bohdan': 'Designer', 'bio.bohdan': 'Draws quiet posters and walks the cobbles.',
        'job.taras': 'Engineer', 'bio.taras': 'Builds instruments and listens more than he talks.',
        'job.mykola': 'Barista', 'bio.mykola': 'Pulls morning coffee and walks the seafront.',
        'job.yuriy': 'Architect', 'bio.yuriy': 'Draws bridges and walks the river after.',
        'job.oleks': 'Teacher', 'bio.oleks': 'Teaches and keeps Fridays unplanned.',
        'job.vasyl': 'Editor', 'bio.vasyl': 'Edits city notes and rides home.',
        'job.tobias': 'Editor', 'bio.tobias': 'Edits essays and walks the long way home.',
        'job.felix': 'Engineer', 'bio.felix': 'Builds small instruments and watches the harbor.',
        'job.jonas': 'Barista', 'bio.jonas': 'Opens early and reads on the break.',
        'job.lukas': 'Architect', 'bio.lukas': 'Draws calm houses and cycles after site visits.',
        'job.pavel': 'Courier', 'bio.pavel': 'Rides across the city and stops for soup.',
        'job.anton': 'Barista', 'bio.anton': 'Pulls morning coffee and reads on the break.',
        'job.henrik': 'Carpenter', 'bio.henrik': 'Builds shelves and walks the waterfront after.',
        'job.victor': 'Teacher', 'bio.victor': 'Teaches literature and keeps evenings slow.',
        'job.daniel': 'Architect', 'bio.daniel': 'Draws small houses and walks home after site visits.',
        'job.sergei': 'Mechanic', 'bio.sergei': 'Fixes cars in the morning and reads after work.'
      },
      zh: {
        'job.nina': '大提琴手', 'bio.nina': '在小房间里拉琴，沿河走回家。',
        'job.isla': '舞美设计', 'bio.isla': '搭小型舞台，留到最后一声提示。',
        'job.kateryna': '摄影师', 'bio.kateryna': '拍街角和深夜的火车。',
        'job.freya': '向导', 'bio.freya': '带短途徒步，回来煮汤。',
        'job.amelie': '面包师', 'bio.amelie': '很早开火，把周日过得慢一点。',
        'job.greta': '钢琴家', 'bio.greta': '早上练琴，在电车上读谱。',
        'job.leyla': '图书管理员', 'bio.leyla': '守着安静的阅览室，黄昏走回家。',
        'job.zarina': '档案员', 'bio.zarina': '整理老照片，喜欢很长的午餐。',
        'job.polina': '插画师', 'bio.polina': '画海报，光线好的时候骑自行车。',
        'job.chloe': '电台主持', 'bio.chloe': '录深夜节目，回家绕远路。',
        'job.lucia': '修复师', 'bio.lucia': '清理旧画框，等到傍晚的光。',
        'job.anastasia': '舞者', 'bio.anastasia': '下午排练，结束后沿海边走。',
        'job.marie': '艺术总监', 'bio.marie': '做安静的方案，周五晚上空出来。',
        'job.svetlana': '教授', 'bio.svetlana': '教历史，周五不安排计划。',
        'job.hanna': '织物设计', 'bio.hanna': '织安静的纹样，去港口散步。',
        'job.ingrid': '糕点师', 'bio.ingrid': '早上烤面包，骑车去港口。',
        'job.adam': '编辑', 'bio.adam': '改文章，在火车上读书。',
        'job.mark': '工程师', 'bio.mark': '做小型乐器，听得比说得多。',
        'job.james': '出庭律师', 'bio.james': '早上读案卷，庭审后沿河走。',
        'job.julien': '主厨', 'bio.julien': '做短菜单，开餐前去市场。',
        'job.marco': '摄影师', 'bio.marco': '拍傍晚的街道，等到最后的光。',
        'job.dmitri': '工程师', 'bio.dmitri': '设计小桥，河面结冰时去滑冰。',
        'job.andriy': '设计师', 'bio.andriy': '画安静的海报，骑车穿过城市。',
        'job.erik': '音乐人', 'bio.erik': '在小房间弹吉他，去港口散步。',
        'job.lucas': '制片', 'bio.lucas': '做短片，喜欢很晚的咖啡。',
        'job.kenji': '产品设计', 'bio.kenji': '设计日常用具，天黑后走回家。',
        'job.omar': '顾问', 'bio.omar': '做从容的项目，上班前游泳。',
        'job.emre': '教师', 'bio.emre': '教历史，下课后去海边走。',
        'job.liam': '教练', 'bio.liam': '黎明带人跑步，然后做一顿早餐。',
        'job.sean': '作者', 'bio.sean': '写短文，在公交车上读书。',
        'job.mila': '花店店员', 'bio.mila': '扎小束花，穿过老城走回家。',
        'job.klara': '咖啡师', 'bio.klara': '很早开店，两单之间画素描。',
        'job.nargiza': '教师', 'bio.nargiza': '教阅读，天黑前走回家。',
        'job.tanya': '护士', 'bio.tanya': '上白班，晚上做一顿简单的晚饭。',
        'job.nadia': '编辑', 'bio.nadia': '改文章，周日不安排计划。',
        'job.vera': '会计', 'bio.vera': '把账做完，下班后沿河走。',
        'job.irina': '翻译', 'bio.irina': '译小说，在地铁上看书。',
        'job.oksana': '药剂师', 'bio.oksana': '把柜台守得安静，黄昏走回家。',
        'job.elina': '建筑师', 'bio.elina': '画安静的房子，周五去港口散步。',
        'job.aisyah': '设计师', 'bio.aisyah': '做小海报，穿过市区走回家。',
        'job.nurul': '教师', 'bio.nurul': '上午上课，下课停下来喝茶。',
        'job.meiling': '护士', 'bio.meiling': '在病房上班，晚上过得安静。',
        'job.divya': '会计', 'bio.divya': '把账做完，在树下走一走。',
        'job.farah': '咖啡师', 'bio.farah': '很早开店，休息时画两笔。',
        'job.liyana': '药剂师', 'bio.liyana': '把柜台守稳，黄昏走回家。',
        'job.yasmin': '花店店员', 'bio.yasmin': '扎小束花，沿河走回去。',
        'job.intan': '编辑', 'bio.intan': '改故事，周五去看水面。',
        'job.huda': '护士', 'bio.huda': '上早班，下班后走回家。',
        'job.syafiqah': '设计师', 'bio.syafiqah': '做小型活动视觉，周五安排得轻一点。',
        'job.peiying': '编辑', 'bio.peiying': '改专题，在火车上看书。',
        'job.amira': '教师', 'bio.amira': '上早课，下课停下来喝茶。',
        'job.kavitha': '药剂师', 'bio.kavitha': '把柜台守得安静，下班后去海边走。',
        'job.nadiah': '咖啡师', 'bio.nadiah': '早上开店，两单之间画两笔。',
        'job.suzanne': '会计', 'bio.suzanne': '把账做完，晚上过得安静。',
        'job.balqis': '花店店员', 'bio.balqis': '在早市扎小束花。',
        'job.fatimah': '建筑师', 'bio.fatimah': '画安静的房子，沿湖走一走。',
        'job.jiawen': '咖啡师', 'bio.jiawen': '做咖啡，打烊后在镇上走。',
        'job.rashida': '教师', 'bio.rashida': '教文学，周日过得慢一点。',
        'job.wani': '翻译', 'bio.wani': '译短稿，坐渡轮回家。',
        'job.zalika': '造型师', 'bio.zalika': '做晚装造型，天黑后还在外面。',
        'job.soraya': '主持', 'bio.soraya': '主持私人晚宴，喜欢夜里开车。',
        'job.elaine': '模特', 'bio.elaine': '夜里拍摄，穿过灯火走回家。',
        'job.huixin': '买手', 'bio.huixin': '买晚装，周末常临时起意。',
        'job.sabrina': '摄影师', 'bio.sabrina': '在太阳下拍照，总想再留一张。',
        'job.meiqi': '创作者', 'bio.meiqi': '拍短片，晚上剪到很晚。',
        'job.annabel': '造型师', 'bio.annabel': '搭配衣服，中午前发出去。',
        'job.poppy': '编辑', 'bio.poppy': '改文化稿，下雨天走回家。',
        'job.hannahc': '设计师', 'bio.hannahc': '做海报，完工后去港口走。',
        'job.imogen': '主持', 'bio.imogen': '主持夜宵，熟悉末班车。',
        'job.camille': '买手', 'bio.camille': '给小店买衣服，自己打烊。',
        'job.lea': '教师', 'bio.lea': '教美术，工作室开到很晚。',
        'job.ines': '造型师', 'bio.ines': '给晚宴做造型，沿河走回家。',
        'job.rina': '模特', 'bio.rina': '夜里拍摄，坐末班车回去。',
        'job.seoyeon': '创作者', 'bio.seoyeon': '拍城市夜景，剪到很晚。',
        'job.alisa': '主持', 'bio.alisa': '晚上招呼客人，最后一位走了再回家。',
        'job.ruby': '果园员', 'bio.ruby': '早上摘果子，收工后再沿田垄走一圈。',
        'job.paige': '造型师', 'bio.paige': '搭配衣服，下午常去海边。',
        'job.brooke': '买手', 'bio.brooke': '给小店买衣服，在家拍短片。',
        'job.nora': '设计师', 'bio.nora': '做平面，晚上安排得松一点。',
        'job.tessa': '咖啡师', 'bio.tessa': '早上开店，戴着亮帽子走回家。',
        'job.marina': '主持', 'bio.marina': '周末招呼客人，日落之后还在外面。',
        'job.nuria': '向导', 'bio.nuria': '夜里带人走过老城区。',
        'job.mali': '造型师', 'bio.mali': '做街头造型，自己走路穿城。',
        'job.lena': '编辑', 'bio.lena': '改城市稿，天黑后走回家。',
        'job.mara': '设计师', 'bio.mara': '做海报，周五去港口看水。',
        'job.jana': '建筑师', 'bio.jana': '画安静的房间，周日不安排。',
        'job.saskia': '买手', 'bio.saskia': '给小店进衣服，自己打烊。',
        'job.frieda': '教师', 'bio.frieda': '教美术，穿过公园走回家。',
        'job.pia': '造型师', 'bio.pia': '上午把造型定下来发出去。',
        'job.helene': '译者', 'bio.helene': '译短文，在电车上读书。',
        'job.lotta': '咖啡师', 'bio.lotta': '早上开门，空档里画画。',
        'job.annika': '主持', 'bio.annika': '晚上请客，熟夜班车。',
        'job.nele': '摄影师', 'bio.nele': '拍砖墙街道，多留一张。',
        'job.carla': '花艺师', 'bio.carla': '扎小束花，在老城走。',
        'job.mina': '护士', 'bio.mina': '上早班，晚上过得很静。',
        'job.yilin': '编辑', 'bio.yilin': '改专题，喜欢把茶喝久一点。',
        'job.xue': '设计师', 'bio.xue': '做小方案，在胡同里走。',
        'job.qian': '教师', 'bio.qian': '教设计，下课后沿湖走。',
        'job.ruoxi': '买手', 'bio.ruoxi': '买夜装，周末不排满。',
        'job.mengyao': '摄影师', 'bio.mengyao': '拍夜市，很晚才修图。',
        'job.lan': '造型师', 'bio.lan': '做城市造型，坐末班车。',
        'job.mio': '咖啡师', 'bio.mio': '打咖啡，打烊后沿河走。',
        'job.yuki': '向导', 'bio.yuki': '带人走安静的街。',
        'job.astrid': '建筑师', 'bio.astrid': '画小公寓，沿水骑车。',
        'job.maja': '编辑', 'bio.maja': '改文章，周五不安排。',
        'job.elin': '设计师', 'bio.elin': '做海报，走路过桥。',
        'job.saga': '教师', 'bio.saga': '教文学，在火车上读书。',
        'job.beatriz': '造型师', 'bio.beatriz': '做暖色造型，坐电车回家。',
        'job.rita': '向导', 'bio.rita': '黄昏带人沿河走。',
        'job.inesp': '咖啡师', 'bio.inesp': '开门营业，包里有速写本。',
        'job.catarina': '主持', 'bio.catarina': '周末请客，留到日落。',
        'job.solveig': '摄影师', 'bio.solveig': '拍冬天的街，踩雪回家。',
        'job.thea': '花艺师', 'bio.thea': '扎花，看港口。',
        'job.idun': '编辑', 'bio.idun': '改安静的文章，下班骑车。',
        'job.liv': '向导', 'bio.liv': '蓝调时分带短途散步。',
        'job.elsa': '译者', 'bio.elsa': '译小说，坐电车。',
        'job.lara': '咖啡师', 'bio.lara': '早上打咖啡，沿河走。',
        'job.marlene': '教师', 'bio.marlene': '教音乐，周日过得慢。',
        'job.sophiea': '向导', 'bio.sophiea': '带城市散步，回来做饭。',
        'job.elise': '设计师', 'bio.elise': '做方案，周五留得轻。',
        'job.noemie': '买手', 'bio.noemie': '给小店进货，自己关门。',
        'job.lien': '摄影师', 'bio.lien': '拍运河，等到最后的光。',
        'job.fien': '花艺师', 'bio.fien': '早上扎小束花。',
        'job.aino': '建筑师', 'bio.aino': '画安静的房间，去港口走。',
        'job.saara': '编辑', 'bio.saara': '改故事，晚上空着。',
        'job.emmi': '设计师', 'bio.emmi': '做织物，骑车回家。',
        'job.pinja': '教师', 'bio.pinja': '教书，天短的时候也去走。',
        'job.freja': '造型师', 'bio.freja': '做简单造型，然后骑车。',
        'job.idad': '咖啡师', 'bio.idad': '很早开门，休息时读书。',
        'job.mette': '护士', 'bio.mette': '上白班，晚饭做得很简单。',
        'job.naja': '摄影师', 'bio.naja': '拍港口，黄昏走回家。',
        'job.tereza': '向导', 'bio.tereza': '带人走老城。',
        'job.barbora': '编辑', 'bio.barbora': '改文章，周日空出来。',
        'job.nikola': '设计师', 'bio.nikola': '做海报，下班去走。',
        'job.adela': '教师', 'bio.adela': '教历史，喜欢很长的午餐。',
        'job.zsofia': '译者', 'bio.zsofia': '译小书，坐电车。',
        'job.reka': '咖啡师', 'bio.reka': '打咖啡，空档里画画。',
        'job.boglarka': '主持', 'bio.boglarka': '请客吃饭，之后沿河走。',
        'job.dorina': '花艺师', 'bio.dorina': '扎花，店里很静。',
        'job.katrin': '建筑师', 'bio.katrin': '画老房子，沿城墙走。',
        'job.liis': '编辑', 'bio.liis': '改校园故事，骑车回家。',
        'job.maarja': '向导', 'bio.maarja': '沿海边走，周五不安排。',
        'job.helina': '教师', 'bio.helina': '教书，天黑前走回家。',
        'job.alba': '造型师', 'bio.alba': '做城市造型，日落后还在外面。',
        'job.mar': '摄影师', 'bio.mar': '拍傍晚的街，去港口走。',
        'job.claudia': '买手', 'bio.claudia': '给小店进货，很晚关门。',
        'job.laia': '编辑', 'bio.laia': '改专题，坐电车回家。',
        'job.giulia': '买手', 'bio.giulia': '买衣服，熟夜班车。',
        'job.chiara': '向导', 'bio.chiara': '带人走安静的小巷。',
        'job.francesca': '主持', 'bio.francesca': '很晚还在桌上，之后去海边走。',
        'job.beatrice': '建筑师', 'bio.beatrice': '画小工作室，周日过得慢。',
        'job.zofia': '向导', 'bio.zofia': '走老城，回来读书。',
        'job.kasia': '设计师', 'bio.kasia': '做海报，看港口。',
        'job.magda': '编辑', 'bio.magda': '改文章，晚上空着。',
        'job.aga': '教师', 'bio.aga': '教文学，走回家。',
        'job.aoife': '编辑', 'bio.aoife': '改短稿，下雨也走。',
        'job.niamh': '摄影师', 'bio.niamh': '拍河，多留一张。',
        'job.orla': '咖啡师', 'bio.orla': '开门，打烊后去港口。',
        'job.maeve': '教师', 'bio.maeve': '教书，周日不安排。',
        'job.wei': '设计师', 'bio.wei': '做产品，天黑后走回家。',
        'job.haoz': '建筑师', 'bio.haoz': '画安静的房子，在地铁上读书。',
        'job.junli': '工程师', 'bio.junli': '做小工具，很晚才吃饭。',
        'job.taow': '教师', 'bio.taow': '教书，把茶喝得很久。',
        'job.mingz': '摄影师', 'bio.mingz': '拍湖，夜里修图。',
        'job.boli': '咖啡师', 'bio.boli': '打咖啡，去夜市走。',
        'job.kaix': '编辑', 'bio.kaix': '改文章，在树下走。',
        'job.pengh': '设计师', 'bio.pengh': '做海报，下班过江。',
        'job.leis': '向导', 'bio.leis': '带人走古城墙。',
        'job.dongm': '建筑师', 'bio.dongm': '画坡上的房子，骑车回家。',
        'job.fengh': '教练', 'bio.fengh': '早上训练，沿海边走。',
        'job.yangg': '译者', 'bio.yangg': '译说明书，晚上很静。',
        'job.minjae': '设计师', 'bio.minjae': '做物件，坐末班车。',
        'job.jihoon': '摄影师', 'bio.jihoon': '拍港口，顶风走回家。',
        'job.seungwoo': '咖啡师', 'bio.seungwoo': '很早开门，空档读书。',
        'job.hyunwoo': '编辑', 'bio.hyunwoo': '改专题，下班骑车。',
        'job.taehyun': '工程师', 'bio.taehyun': '做小设备，晚饭很简单。',
        'job.sungmin': '教师', 'bio.sungmin': '教设计，去市场走。',
        'job.dohyun': '建筑师', 'bio.dohyun': '画安静的房间，走古城墙。',
        'job.jaehyuk': '向导', 'bio.jaehyuk': '带海边散步，上班前游泳。',
        'job.hafiz': '设计师', 'bio.hafiz': '做海报，穿过城市走回家。',
        'job.azlan': '摄影师', 'bio.azlan': '拍街角，留下来喝茶。',
        'job.danial': '咖啡师', 'bio.danial': '开门，休息时画画。',
        'job.arif': '向导', 'bio.arif': '沿河走，周五留得轻。',
        'job.rizal': '教师', 'bio.rizal': '教书，下课后看海。',
        'job.ikram': '编辑', 'bio.ikram': '改短稿，走老城。',
        'job.farid': '买手', 'bio.farid': '给小店进货，自己关门。',
        'job.harith': '工程师', 'bio.harith': '做小工具，下班做饭。',
        'job.niran': '设计师', 'bio.niran': '做夜间造型，走路穿城。',
        'job.kitti': '教师', 'bio.kitti': '教书，之后走老城。',
        'job.somchai': '向导', 'bio.somchai': '带短途海边路，人在路上。',
        'job.anan': '主持', 'bio.anan': '晚上待客，之后去海滨道。',
        'job.worawit': '咖啡师', 'bio.worawit': '开门，休息时读书。',
        'job.pracha': '编辑', 'bio.pracha': '改本地故事，周日过得慢。',
        'job.thanapol': '摄影师', 'bio.thanapol': '拍晨雾，很晚修图。',
        'job.noppadon': '建筑师', 'bio.noppadon': '画小房子，走回家。',
        'job.maksim': '设计师', 'bio.maksim': '做海报，之后沿河走。',
        'job.igor': '工程师', 'bio.igor': '修小机器，下班读书。',
        'job.vladb': '咖啡师', 'bio.vladb': '打咖啡，骑车回家。',
        'job.artyom': '教师', 'bio.artyom': '教历史，走老街。',
        'job.olegb': '摄影师', 'bio.olegb': '拍灰色的街，多留一张。',
        'job.romanb': '编辑', 'bio.romanb': '改文章，晚上很静。',
        'job.bohdan': '设计师', 'bio.bohdan': '画安静的海报，走石板路。',
        'job.taras': '工程师', 'bio.taras': '做乐器，听得比说得多。',
        'job.mykola': '咖啡师', 'bio.mykola': '早上打咖啡，去海边走。',
        'job.yuriy': '建筑师', 'bio.yuriy': '画桥，之后沿河走。',
        'job.oleks': '教师', 'bio.oleks': '教书，周五不安排。',
        'job.vasyl': '编辑', 'bio.vasyl': '改城市笔记，骑车回家。',
        'job.tobias': '编辑', 'bio.tobias': '改文章，回家绕远路。',
        'job.felix': '工程师', 'bio.felix': '做小乐器，看港口。',
        'job.jonas': '咖啡师', 'bio.jonas': '很早开门，休息时读书。',
        'job.lukas': '建筑师', 'bio.lukas': '画安静的房子，看完工地骑车。',
        'job.pavel': '快递员', 'bio.pavel': '骑车穿城，中途停下来喝汤。',
        'job.anton': '咖啡师', 'bio.anton': '早上做咖啡，休息时看书。',
        'job.henrik': '木工', 'bio.henrik': '做架子，完工后去海边走。',
        'job.victor': '教师', 'bio.victor': '教文学，晚上过得慢一点。',
        'job.daniel': '建筑师', 'bio.daniel': '画小房子，看完工地走回家。',
        'job.sergei': '机械师', 'bio.sergei': '上午修车，下班后看书。'
      }
    };

    function u(key) {
      return (UI[state.lang] || UI.en)[key] || UI.en[key];
    }

    function persist() {
      try {
        localStorage.setItem('vionai-app-v3', JSON.stringify({
          decisions: state.decisions,
          deck: state.deck,
          matches: state.matches,
          threads: state.threads,
          filters: state.filters,
          segment: state.segment,
          safetyOnlyLiked: state.safetyOnlyLiked,
          credits: state.credits,
          premium: state.premium,
          me: state.me
        }));
      } catch (err) { /* private mode */ }
    }

    function restore() {
      try {
        const raw = JSON.parse(localStorage.getItem('vionai-app-v3') || 'null');
        if (!raw || typeof raw !== 'object') return;
        if (raw.decisions && typeof raw.decisions === 'object') state.decisions = raw.decisions;
        if (raw.deck && typeof raw.deck === 'object') state.deck = raw.deck;
        if (Array.isArray(raw.matches) && raw.matches.length) state.matches = raw.matches;
        if (raw.threads && typeof raw.threads === 'object') state.threads = raw.threads;
        if (raw.filters && typeof raw.filters === 'object') {
          state.filters = { ...state.filters, ...raw.filters, gender: 'all' };
        }
        if (raw.segment === 'forYou' || raw.segment === 'everyone') state.segment = raw.segment;
        if (typeof raw.safetyOnlyLiked === 'boolean') state.safetyOnlyLiked = raw.safetyOnlyLiked;
        if (Number.isFinite(raw.credits)) state.credits = raw.credits;
        if (typeof raw.premium === 'boolean') state.premium = raw.premium;
        if (raw.me && raw.me.registered) state.me = normalizeMe(raw.me);
        else state.me = blankMe();
        state.me.avatar = state.me.registered ? storedAvatar() : '';
      catchUpReplies();
      } catch (err) { /* ignore broken storage */ }
    }

    function esc(s) {
      return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function person(id) { return PEOPLE.find((p) => p.id === id); }
    function accountName() {
      return (state.me.name || '').trim();
    }
    function nameBook() {
      try { return JSON.parse(localStorage.getItem('vionai-names') || '{}'); } catch (err) { return {}; }
    }
    function saveAccountName(name) {
      state.me.name = name;
      if (!state.ip) return;
      const book = nameBook();
      book[state.ip] = name;
      try { localStorage.setItem('vionai-names', JSON.stringify(book)); } catch (err) { /* private mode */ }
    }
    function accountBook() {
      try { return JSON.parse(localStorage.getItem('vionai-accounts') || '{}'); } catch (err) { return {}; }
    }
    function writeAccountBook(book) {
      try { localStorage.setItem('vionai-accounts', JSON.stringify(book)); } catch (err) { /* private mode */ }
    }
    function saveRegistration(fields) {
      state.me = normalizeMe({ ...fields, registered: true });
      const book = accountBook();
      if (state.ip) {
        book[state.ip] = state.me;
        delete book._pending;
      } else {
        book._pending = state.me;
      }
      writeAccountBook(book);
      saveAccountName(state.me.name);
      persist();
    }
    function readRegistration() {
      const c = regCopy();
      const name = (document.getElementById('reg-name').value || '').trim().slice(0, 24);
      const age = Number(document.getElementById('reg-age').value);
      const place = (document.getElementById('reg-place').value || '').trim().slice(0, 48);
      const gender = document.getElementById('reg-gender').value;
      const email = (document.getElementById('reg-email').value || '').trim().slice(0, 80);
      if (!name || !place || (gender !== 'f' && gender !== 'm') || !email) return { error: c.need };
      if (!Number.isInteger(age) || age < 21 || age > 80) return { error: c.ageErr };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: c.mailErr };
      return { name, age, place, gender, email };
    }
    function applyIpAccount(ip) {
      if (!ip) return;
      state.ip = ip;
      const book = accountBook();
      if (book[ip] && book[ip].registered) {
        state.me = normalizeMe(book[ip]);
        saveAccountName(state.me.name);
      } else if (book._pending && book._pending.registered) {
        state.me = normalizeMe(book._pending);
        book[ip] = state.me;
        delete book._pending;
        writeAccountBook(book);
        saveAccountName(state.me.name);
      } else {
        state.me = blankMe();
        const names = nameBook();
        if (typeof names[ip] === 'string') {
          delete names[ip];
          try { localStorage.setItem('vionai-names', JSON.stringify(names)); } catch (err) { /* private mode */ }
        }
      }
      try { localStorage.setItem('vionai-ip-bound', ip); } catch (err) { /* private mode */ }
      const avatars = readAvatarBook();
      if (typeof avatars._pending === 'string') {
        avatars[ip] = avatars._pending;
        delete avatars._pending;
        writeAvatarBook(avatars);
      }
      state.me.avatar = state.me.registered ? storedAvatar() : '';
      persist();
    }
    function readAvatarBook() {
      try { return JSON.parse(localStorage.getItem('vionai-avatars') || '{}'); } catch (err) { return {}; }
    }
    function writeAvatarBook(book) {
      try { localStorage.setItem('vionai-avatars', JSON.stringify(book)); } catch (err) { /* private mode */ }
    }
    function storedAvatar() {
      const book = readAvatarBook();
      if (state.ip && typeof book[state.ip] === 'string') return book[state.ip];
      if (!state.ip && typeof book._pending === 'string') return book._pending;
      return '';
    }
    function saveAvatar(url) {
      state.me.avatar = url;
      const book = readAvatarBook();
      if (state.ip) {
        book[state.ip] = url;
        delete book._pending;
      } else book._pending = url;
      writeAvatarBook(book);
      persist();
    }
    function job(p) { return t('job.' + p.id); }
    function bio(p) { return t('bio.' + p.id); }
    function distLabel(km) {
      if (state.units === 'mi') return t('mi', { n: Math.max(1, Math.round(km * 0.621371)) });
      return t('km', { n: km });
    }
    function fmt(tpl, vars) { return t(tpl, vars); }

    function icon(name) {
      const p = {
        pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.2"/>',
        globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.8 3.8 6 3.8 9s-1.3 6.2-3.8 9c-2.5-2.8-3.8-6-3.8-9s1.3-6.2 3.8-9z"/>',
        sliders: '<path d="M4 7h16M4 17h16"/><circle cx="8" cy="7" r="2.2"/><circle cx="15" cy="17" r="2.2"/>',
        check: '<path d="M5 12.5 9.2 17 19 7"/>',
        heart: '<path d="M12 19s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9z"/>',
        x: '<path d="M7 7l10 10M17 7 7 17"/>',
        undo: '<path d="M8 8H4v4"/><path d="M4.5 9A8 8 0 1 1 6 17"/>',
        chat: '<path d="M6 17.5 4 20v-12a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8z"/>',
        compass: '<circle cx="12" cy="12" r="9"/><path d="m14.8 9.2-1.3 4.3-4.3 1.3 1.3-4.3z"/>',
        cards: '<rect x="6" y="4" width="12" height="16" rx="2"/><path d="M8 7h.01M4.5 8.5 3 18.5A2 2 0 0 0 5 21h10"/>',
        user: '<circle cx="12" cy="8" r="3.2"/><path d="M5.5 19.2a6.5 6.5 0 0 1 13 0"/>',
        phone: '<path d="M8 4.5h2.2l1.2 3-1.6 1a12 12 0 0 0 5.7 5.7l1-1.6 3 1.2V16a2 2 0 0 1-2.2 2A14.5 14.5 0 0 1 6 6.7 2 2 0 0 1 8 4.5z"/>',
        video: '<rect x="3.5" y="7" width="11" height="10" rx="2"/><path d="m14.5 10.5 6-3v9l-6-3z"/>',
        shield: '<path d="M12 3.5 19 6.5v5.2c0 4.2-2.8 7.2-7 8.8-4.2-1.6-7-4.6-7-8.8V6.5z"/><path d="m8.8 12 2.1 2.1 4.3-4.4"/>',
        crown: '<path d="M4 16.5 6 8l4 4 2-6 2 6 4-4 2 8.5z"/><path d="M5 19.5h14"/>',
        spark: '<path d="M12 3.5 13.6 9H19l-4.4 3.3L16.2 18 12 14.8 7.8 18l1.6-5.7L5 9h5.4z"/>',
        back: '<path d="M15 5 8 12l7 7"/>',
        send: '<path d="m4 12 16-7-6 16-2.2-6.2z"/>',
        signal: '<path d="M4 16v2M8 13v5M12 10v8M16 6v12"/>',
        wifi: '<path d="M5 10.5a10 10 0 0 1 14 0"/><path d="M8 13.2a6 6 0 0 1 8 0"/><circle cx="12" cy="17" r="1"/>',
        battery: '<rect x="3" y="8" width="16" height="8" rx="2"/><path d="M21 11v2"/>',
        chev: '<path d="m9 6 6 6-6 6"/>',
        moon: '<path d="M16.5 13.2A6.5 6.5 0 0 1 10.8 7 7 7 0 1 0 17 16.2a6.5 6.5 0 0 1-.5-3z"/>',
        sun: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18"/>'
      };
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p[name] || ''}</svg>`;
    }

    function pool() {
      const f = state.filters;
      const rows = PEOPLE.filter((p) => {
        if (f.gender !== 'all' && p.gender !== f.gender) return false;
        if (p.age < f.ageMin || p.age > f.ageMax) return false;
        if (p.km > f.distance) return false;
        if (f.verified && !p.verified) return false;
        return true;
      });
      return rows;
    }

    function womenFirst(a, b) {
      return (a.rank - b.rank) || (a.km - b.km);
    }

    function nearbyShown(list) {
      const f = state.filters;
      const ageSpan = Math.max(1, f.ageMax - f.ageMin);
      const reach = Math.max(8, f.distance);
      const crowd = f.gender === 'm' ? 2.6 : f.gender === 'all' ? 4.4 : 3.4;
      let n = Math.round(list.length * crowd * (ageSpan / 22) * Math.min(1, reach / 50));
      if (f.verified) n = Math.round(n * 0.7);
      if (state.country && list.length && list.every((p) => p.cc === state.country)) {
        n = Math.max(n, Math.round(128 * (ageSpan / 22) * Math.min(1, reach / 50)));
      }
      return Math.max(list.length, n);
    }

    function discoverList() {
      const list = pool().slice();
      if (state.segment === 'forYou') {
        return list
          .filter((p) => p.verified || p.km <= 8)
          .sort(womenFirst);
      }
      return list.sort(womenFirst);
    }

    let nearIds = [];
    let nearRecent = [];
    let nearTimers = [];

    function clearNear() {
      nearTimers.forEach((id) => clearTimeout(id));
      nearTimers = [];
    }

    function shuffleIds(list) {
      const ids = list.slice();
      for (let i = ids.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const swap = ids[i];
        ids[i] = ids[j];
        ids[j] = swap;
      }
      return ids;
    }

    function mixWomenHeavy(ids) {
      if (state.filters.gender !== 'all') return shuffleIds(ids);
      const women = [];
      const men = [];
      ids.forEach((id) => {
        const p = person(id);
        if (p && p.gender === 'm') men.push(id);
        else women.push(id);
      });
      const wIds = shuffleIds(women);
      const mIds = shuffleIds(men);
      const out = [];
      let w = 0;
      let m = 0;
      while (w < wIds.length || m < mIds.length) {
        for (let n = 0; n < 4 && w < wIds.length; n += 1) out.push(wIds[w++]);
        if (m < mIds.length) out.push(mIds[m++]);
      }
      return out;
    }

    function pickBiased(indexes, source) {
      if (!indexes.length) return -1;
      if (state.filters.gender !== 'all') return indexes[Math.floor(Math.random() * indexes.length)];
      const women = [];
      const men = [];
      indexes.forEach((i) => {
        const p = person(source[i]);
        if (p && p.gender === 'm') men.push(i);
        else women.push(i);
      });
      const bag = women.concat(women, women, women, men);
      const pool = bag.length ? bag : indexes;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function splitBoards() {
      const list = discoverList();
      const key = gridFilterKey();
      const all = list.map((p) => p.id);
      const merged = nearIds.concat(gridIds);
      const unique = new Set(merged);
      if (key === gridKey && merged.length === all.length && unique.size === all.length && all.every((id) => unique.has(id))) return;
      const ids = mixWomenHeavy(all.slice());
      const rail = ids.length <= 8 ? Math.ceil(ids.length / 2) : 8;
      nearIds = ids.slice(0, rail);
      gridIds = ids.slice(rail);
      const glam = { zalika: 1, soraya: 1, elaine: 1, huixin: 1, sabrina: 1, meiqi: 1, annabel: 1, imogen: 1, ines: 1, rina: 1, seoyeon: 1, alisa: 1 };
      const supplied = ['ruby', 'paige', 'brooke', 'nora', 'tessa', 'marina', 'nuria', 'mali'].filter((id) => state.decisions[id] !== 'like');
      nearIds.forEach((id, i) => {
        if (!glam[id] && supplied.indexOf(id) < 0) return;
        const j = gridIds.findIndex((g) => !glam[g] && supplied.indexOf(g) < 0);
        if (j < 0) return;
        const hold = gridIds[j];
        gridIds[j] = id;
        nearIds[i] = hold;
      });
      const front = [];
      const rest = [];
      gridIds.forEach((id) => {
        if (supplied.indexOf(id) >= 0) front.push(id);
        else rest.push(id);
      });
      front.sort((a, b) => supplied.indexOf(a) - supplied.indexOf(b));
      gridIds = front.concat(rest);
      gridKey = key;
      nearRecent = nearIds.slice();
    }

    function releaseSpot(id) {
      const ni = nearIds.indexOf(id);
      if (ni >= 0) {
        nearIds.splice(ni, 1);
        const fill = gridIds.findIndex((g) => g !== id);
        if (fill >= 0) nearIds.push(gridIds.splice(fill, 1)[0]);
        return;
      }
      const gi = gridIds.indexOf(id);
      if (gi < 0) return;
      gridIds.splice(gi, 1);
      gridIds.push(id);
    }

    function ensureNear() {
      splitBoards();
    }

    function pickNear(exclude) {
      const list = discoverList();
      let choices = list.filter((p) => !exclude.has(p.id) && nearRecent.indexOf(p.id) === -1);
      if (!choices.length) choices = list.filter((p) => !exclude.has(p.id));
      if (!choices.length) return null;
      const next = choices[Math.floor(Math.random() * choices.length)];
      nearRecent.push(next.id);
      if (nearRecent.length > 20) nearRecent.shift();
      return next;
    }

    function paintNearSlot(i, p) {
      const btn = document.querySelector('#near-rail [data-slot="' + i + '"]');
      if (!btn || !p) return;
      btn.dataset.id = p.id;
      btn.setAttribute('href', paneHref({ person: p.id }));
      btn.setAttribute('aria-label', t('open') + ' ' + p.name);
      btn.classList.remove('near-swap');
      void btn.offsetWidth;
      btn.classList.add('near-swap');
      const ring = btn.querySelector('.ring');
      if (ring) {
        ring.innerHTML = monogram(p, false);
        mountPhoto(ring.querySelector('img'), true);
      }
      const name = btn.querySelector('.near-name');
      const dist = btn.querySelector('.near-dist');
      if (name) name.textContent = p.name.split(' ')[0];
      if (dist) dist.textContent = distLabel(p.km);
    }

    function freshFaceIndexes() {
      const face = Math.min(9, gridIds.length);
      const showing = new Set(nearIds.concat(gridIds.slice(0, face)));
      const out = [];
      for (let k = face; k < gridIds.length; k += 1) {
        if (!showing.has(gridIds[k])) out.push(k);
      }
      return out;
    }

    function pickWomanSwap(leavingId) {
      const wantMan = state.filters.gender === 'm';
      const fit = freshFaceIndexes().filter((i) => {
        const p = person(gridIds[i]);
        if (!p || p.id === leavingId) return false;
        return wantMan ? p.gender === 'm' : p.gender !== 'm';
      });
      if (!fit.length) return -1;
      return fit[Math.floor(Math.random() * fit.length)];
    }

    function swapWait() {
      return 8000 + Math.floor(Math.random() * 2001);
    }

    function rotateNear(i) {
      if (state.tab !== 'discover') return;
      const leaving = nearIds[i];
      const j = pickWomanSwap(leaving);
      if (j < 0) {
        scheduleNear(i);
        return;
      }
      const arriving = person(gridIds[j]);
      nearIds[i] = gridIds[j];
      gridIds[j] = leaving;
      if (arriving) paintNearSlot(i, arriving);
      paintGridCard(j);
      scheduleNear(i);
    }

    function scheduleNear(i) {
      nearTimers[i] = setTimeout(() => rotateNear(i), swapWait());
    }

    function startNear() {
      clearNear();
      ensureNear();
    }

    let gridIds = [];
    let gridKey = '';
    let gridTimerKey = '';
    let gridTimers = [];

    function clearGrid() {
      gridTimers.forEach((id) => clearTimeout(id));
      gridTimers = [];
    }

    function gridFilterKey() {
      const f = state.filters;
      return [state.segment, f.gender, f.ageMin, f.ageMax, f.distance, f.verified ? 1 : 0, state.country || ''].join('|');
    }

    function ensureGrid() {
      splitBoards();
    }

    function paintGridCard(i) {
      const node = document.querySelector('#look-grid [data-card="' + i + '"]');
      const p = person(gridIds[i]);
      if (!node || !p) return;
      node.outerHTML = discoverCard(p, i, true);
      const next = document.querySelector('#look-grid [data-card="' + i + '"] img');
      if (next) mountPhoto(next, true);
    }

    function rotateGrid(i) {
      if (state.tab !== 'discover') return;
      const leaving = gridIds[i];
      const j = pickWomanSwap(leaving);
      if (j < 0) {
        scheduleGrid(i);
        return;
      }
      const swap = gridIds[i];
      gridIds[i] = gridIds[j];
      gridIds[j] = swap;
      paintGridCard(i);
      paintGridCard(j);
      scheduleGrid(i);
    }

    function scheduleGrid(i) {
      gridTimers[i] = setTimeout(() => rotateGrid(i), swapWait());
    }

    function startGrid() {
      if (state.tab !== 'discover' || !introFinished) {
        clearGrid();
        gridTimerKey = '';
        return;
      }
      ensureGrid();
      const face = Math.min(9, gridIds.length);
      if (gridTimerKey === gridKey && gridTimers.length === face) return;
      clearGrid();
      gridTimerKey = gridKey;
      for (let i = 0; i < face; i += 1) scheduleGrid(i);
    }

    const SUPPLIED_PHOTOS = ['ruby', 'paige', 'brooke', 'nora', 'tessa', 'marina', 'nuria', 'mali'];

    function queue() {
      const ids = new Set(state.matches);
      const list = pool().filter((p) => !ids.has(p.id) && !state.deck[p.id]);
      const pin = new Set(SUPPLIED_PHOTOS);
      const front = [];
      const rest = [];
      list.forEach((p) => (pin.has(p.id) ? front : rest).push(p));
      front.sort((a, b) => SUPPLIED_PHOTOS.indexOf(a.id) - SUPPLIED_PHOTOS.indexOf(b.id));
      rest.sort(womenFirst);
      return front.concat(rest);
    }

    function toast(text) {
      const el = document.getElementById('toast');
      el.textContent = text;
      el.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
    }

    function photoSrc(id) {
      if (window.VIONAI_PHOTOS && window.VIONAI_PHOTOS[id]) return window.VIONAI_PHOTOS[id];
      return '';
    }

    const warmedPhotos = new Set();
    const warmKeep = [];
    function warmPhoto(id) {
      const src = photoSrc(id);
      if (!id || !src || warmedPhotos.has(id)) return;
      warmedPhotos.add(id);
      const img = new Image();
      img.dataset.pid = id;
      warmKeep.push(img);
      img.decoding = 'async';
      img.src = src;
    }

    function mountPhoto(img) {
      if (!img || !(introStarted || introFinished)) return;
      const id = img.getAttribute('data-pid');
      if (!id) return;
      if (img.naturalWidth > 0 && img.getAttribute('src')) return;
      const src = photoSrc(id);
      if (!src) return;
      img.loading = 'eager';
      img.decoding = 'async';
      if (img.getAttribute('src') === src && !img.complete) return;
      if (img.getAttribute('src')) img.removeAttribute('src');
      img.src = src;
    }

    function kickPhoto(img) {
      if (!img || img.naturalWidth > 0) return;
      const id = img.getAttribute('data-pid');
      if (!id) return;
      const hot = warmKeep.some((w) => w.naturalWidth > 0 && w.dataset.pid === id);
      if (hot && img.getAttribute('src')) img.removeAttribute('src');
      mountPhoto(img);
    }
    function ensureShownPhotos() {
      if (!introFinished || document.getElementById('intro') || state.quiz != null) return;
      const viewH = window.innerHeight || 800;
      document.querySelectorAll('#near-rail img[data-pid], #look-grid img[data-pid], .photo-card img[data-pid]').forEach((img) => {
        const rect = img.getBoundingClientRect();
        if (rect.height <= 0 || rect.bottom < -20 || rect.top > viewH + 160) return;
        if (img.naturalWidth > 0) return;
        const id = img.getAttribute('data-pid');
        if (!id) return;
        const src = photoSrc(id);
        const cur = img.getAttribute('src') || '';
        if (cur && cur === src && !img.complete) return;
        if (cur && cur === src && img.complete && src.indexOf('data:') !== 0) {
          const n = Number(img.dataset.try || 0);
          if (n >= 2) return;
          img.dataset.try = String(n + 1);
          img.loading = 'eager';
          img.decoding = 'async';
          img.src = src + (src.indexOf('?') >= 0 ? '&' : '?') + 'r=' + n;
          return;
        }
        img.loading = 'eager';
        img.decoding = 'async';
        if (cur) img.removeAttribute('src');
        img.src = src;
      });
    }

    function refreshShownPhotos() {
      ensureShownPhotos();
    }
    window.refreshShownPhotos = refreshShownPhotos;

    function applyPhotoPack() {
      warmedPhotos.clear();
      document.querySelectorAll('img[data-pid]').forEach((img) => {
        const id = img.getAttribute('data-pid');
        const src = photoSrc(id);
        if (!src || src.indexOf('data:') !== 0) return;
        if (img.naturalWidth > 0 && (img.currentSrc || '').indexOf('data:') === 0) return;
        img.dataset.try = '0';
        if (img.getAttribute('src')) img.removeAttribute('src');
        mountPhoto(img);
      });
      primeHomePhotos();
    }
    window.applyPhotoPack = applyPhotoPack;

    let photoRestTimer = 0;
    let photoScroll = 0;
    function fillVisible() {
      if (!introStarted && !introFinished) return;
      const viewH = window.innerHeight || 800;
      const eager = [];
      const near = [];
      document.querySelectorAll('img[data-pid]').forEach((img) => {
        if (img.getAttribute('src')) return;
        const rect = img.getBoundingClientRect();
        const first = img.getAttribute('data-eager') === '1';
        const seen = rect.height > 0 && rect.bottom > -80 && rect.top < viewH + 320;
        if (first) eager.push(img);
        else if (seen) near.push(img);
      });
      eager.sort((a, b) => (b.getAttribute('fetchpriority') === 'high' ? 1 : 0) - (a.getAttribute('fetchpriority') === 'high' ? 1 : 0));
      eager.forEach((img) => mountPhoto(img, true));
      near.forEach((img) => mountPhoto(img, false));
    }

    function moreGrid() {
      const grid = document.getElementById('look-grid');
      if (!grid || state.tab !== 'discover') return;
      const have = grid.children.length;
      if (have >= gridIds.length) return;
      const rect = grid.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom > vh + 520) return;
      const html = gridIds.slice(have, have + 6).map((id, n) => {
        const p = person(id);
        return p ? discoverCard(p, have + n) : '';
      }).join('');
      if (!html) return;
      grid.insertAdjacentHTML('beforeend', html);
      fillVisible();
    }

    function fillPhotos() {
      if (!introStarted && !introFinished) return;
      clearTimeout(photoRestTimer);
      fillVisible();
    }

    function primeHomePhotos() {
      ensureNear();
      ensureGrid();
      const ids = nearIds.slice(0, 8).concat(gridIds.slice(0, 4));
      let n = 0;
      const tick = () => {
        if (n >= ids.length) return;
        warmPhoto(ids[n]);
        n += 1;
        setTimeout(tick, 40);
      };
      tick();
    }

    function portrait(p, cls, pos, lazy) {
      const style = pos ? ` style="object-position:${pos}"` : '';
      const pri = !lazy && pos === 'center top' ? ' fetchpriority="high"' : '';
      return `<img data-pid="${esc(p.id)}" data-eager="${lazy ? '0' : '1'}" alt="" draggable="false" decoding="async"${pri} class="object-cover ${cls}"${style}>`;
    }

    function monogram(p, large, lazy) {
      return portrait(p, large ? 'absolute inset-0 h-full w-full' : 'h-full w-full', '', lazy);
    }

    function scene(p, face, lazy) {
      return portrait(p, 'absolute inset-0 h-full w-full', face ? 'center top' : '', lazy);
    }

    function tagPills(p, light) {
      return (p.tags || []).map((id) => `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${light ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}">${esc(tag(id))}</span>`).join('');
    }

    function badge(p) {
      if (!p.verified) return '';
      return `<span class="inline-flex items-center gap-1 text-[11px] font-semibold text-ink bg-white/90 rounded-full px-2 py-0.5">${icon('check')}<span class="w-3.5">${''}</span>${esc(t('verified'))}</span>`;
    }

    function renderTop() {
      const lang = LANGS.find((l) => l.id === state.lang);
      const langName = (lang && (lang.label || lang.short)) || '';
      document.getElementById('top').innerHTML = `
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl grad grid place-items-center text-white shrink-0" aria-hidden="true">${icon('heart')}</div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-2">
              <p class="text-[17px] font-extrabold tracking-tight leading-none">Vionai</p>
              ${state.premium ? `<span class="text-[10px] font-bold uppercase tracking-wide grad-text">Premium</span>` : ''}
            </div>
          </div>
          ${homeAnchor({ theme: state.theme === 'dark' ? 'light' : 'dark' }, 'h-10 w-10 rounded-full bg-white border border-line shadow-sm grid place-items-center shrink-0', `<span class="w-4 h-4">${icon(state.theme === 'dark' ? 'sun' : 'moon')}</span>`, `aria-label="${esc(state.theme === 'dark' ? t('theme.toLight') : t('theme.toDark'))}"`)}
          ${homeAnchor({ drawer: 'lang' }, 'h-10 max-w-[46%] pl-3 pr-3.5 rounded-full bg-white border border-line shadow-sm flex items-center gap-1.5 text-[13px] font-bold text-ink min-w-0', `<span class="w-4 h-4 shrink-0">${icon('globe')}</span><span class="truncate">${esc(langName)}</span>`)}
        </div>`;
      document.documentElement.lang = state.lang === 'zh' ? 'zh-Hans' : state.lang;
      document.documentElement.dataset.theme = state.theme === 'dark' ? 'dark' : 'light';
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) themeMeta.setAttribute('content', state.theme === 'dark' ? '#14090C' : '#FFF1F2');
      document.documentElement.dir = lang && lang.rtl ? 'rtl' : 'ltr';
      document.title = 'Vionai';
    }

    const NAV = [
      ['discover', 'compass', 'nav.discover'],
      ['encounters', 'cards', 'nav.encounters'],
      ['chats', 'chat', 'nav.chats'],
      ['likes', 'heart', 'nav.likes'],
      ['profile', 'user', 'nav.profile']
    ];

    function renderNav() {
      const hidden = state.call ? 'invisible pointer-events-none' : '';
      document.getElementById('tabbar').className = `shrink-0 bg-white/95 backdrop-blur border-t border-line shadow-bar grid grid-cols-5 px-1 pt-1.5 ${hidden}`;
      document.getElementById('tabbar').innerHTML = NAV.map(([id, ic, key]) => {
        const on = state.tab === id && !state.call;
        return homeAnchor({ tab: id }, 'flex flex-col items-center gap-1 py-1', `<span class="w-11 h-7 rounded-full grid place-items-center ${on ? 'grad text-white' : 'text-slate-400'}"><span class="w-5 h-5">${icon(ic)}</span></span><span class="text-[10px] font-semibold leading-none ${on ? 'text-brand' : 'text-slate-400'}">${esc(t(key))}</span>`, on ? 'aria-current="page"' : '');
      }).join('');
    }

    function footer() {
      return `<footer class="px-5 pt-8 pb-6 text-center">
        <p class="text-[12px] font-semibold text-ink">© 2026 Vionai</p>
        <div class="mt-3 flex justify-center gap-4 text-[12px] font-semibold">
          <button type="button" data-action="sheet" data-sheet="safety" class="text-brand">${esc(t('footer.safety'))}</button>
          <button type="button" data-action="sheet" data-sheet="privacy" class="text-brand">${esc(t('footer.privacy'))}</button>
          <button type="button" data-action="sheet" data-sheet="help" class="text-brand">${esc(t('footer.help'))}</button>
        </div>
      </footer>`;
    }

    function guide(text) {
      return `<p class="text-[13px] leading-relaxed text-slate-600">${esc(text)}</p>`;
    }

    function genderChip(val, label) {
      const on = state.filters.gender === val;
      const cls = `shrink-0 h-8 px-3 rounded-full text-[12px] font-semibold border ${on ? 'border-transparent text-white grad' : 'border-line bg-white text-ink'}`;
      return homeAnchor({ tab: 'discover', gender: val }, cls, esc(label));
    }

    function chip(key, label, active) {
      const cls = `shrink-0 h-8 px-3 rounded-full text-[12px] font-semibold border ${active ? 'border-transparent text-white grad' : 'border-line bg-white text-ink'}`;
      return homeAnchor({ tab: 'discover', sheet: 'filters', focus: key }, cls, esc(label));
    }

    function renderDiscover() {
      ensureNear();
      ensureGrid();
      const list = discoverList();
      const f = state.filters;
      const ageOn = f.ageMin !== 18 || f.ageMax !== 40;
      const distOn = f.distance !== 50;
      const rail = nearIds.map(person).filter(Boolean).map((p, i) => {
        const inner = `<span class="ring mx-auto block h-[62px] w-[62px] overflow-hidden rounded-full">${monogram(p, false, false)}</span><span class="near-name mt-1.5 block truncate text-[11px] font-semibold">${esc(p.name.split(' ')[0])}</span><span class="near-dist block text-[10px] text-mute">${esc(distLabel(p.km))}</span>`;
        const cls = 'shrink-0 w-[72px] text-center text-ink';
        return homeAnchor({ person: p.id }, cls, inner, `data-slot="${i}" aria-label="${esc(t('open'))} ${esc(p.name)}"`);
      }).join('');
      return `<div class="px-4 pt-3 pb-2">
        <div class="grid grid-cols-2 rounded-full bg-white p-1 shadow-sm">
          ${['everyone', 'forYou'].map((id) => {
            const cls = `h-9 rounded-full text-[13px] font-bold text-center ${state.segment === id ? 'grad text-white' : 'text-slate-500'}`;
            return homeAnchor({ tab: 'discover', segment: id }, cls, esc(t('seg.' + id)));
          }).join('')}
        </div>
        <div class="mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
          ${genderChip('f', t('filter.f'))}
          ${genderChip('m', t('filter.m'))}
          ${chip('age', `${f.ageMin}–${f.ageMax}`, ageOn)}
          ${chip('distance', distLabel(f.distance), distOn)}
          ${chip('verified', t('chip.verified'), f.verified)}
        </div>
        ${list.length ? `<div class="mt-4 flex items-end justify-between"><p class="text-[15px] font-extrabold">${esc(u('near'))}</p><p class="text-[12px] font-semibold text-mute">${esc(t('disc.count', { n: nearbyShown(list) }))}</p></div>
        <div class="mt-3 flex gap-3 overflow-x-auto no-scrollbar pb-1" id="near-rail">${rail}</div>
        <p class="mt-5 text-[15px] font-extrabold">${esc(u('explore'))}</p>
        <div class="mt-3 grid grid-cols-2 gap-2.5" id="look-grid">${gridIds.slice(0, 12).map((id, i) => { const p = person(id); return p ? discoverCard(p, i) : ''; }).join('')}</div>` : `<div class="mt-6 rounded-3xl border border-line bg-white p-6 text-center"><p class="text-sm text-slate-600">${esc(t('disc.empty'))}</p><button type="button" data-action="reset-filters" class="mt-3 h-10 rounded-full px-4 grad text-sm font-bold text-white">${esc(t('disc.reset'))}</button></div>`}
        ${footer()}
      </div>`;
    }

    function discoverCard(p, i, live) {
      const hero = i === 0;
      const liked = state.decisions[p.id] === 'like' || state.matches.includes(p.id);
      return `<article data-card="${i}" class="tile photo-card relative overflow-hidden rounded-[28px] shadow-card ${live ? 'grid-swap' : ''} ${hero ? 'col-span-2 h-[340px]' : 'h-[228px]'}" style="animation-delay:${Math.min(i, 7) * 40}ms;background:${p.a}">
        ${scene(p, hero, i >= 3)}
        <button type="button" data-action="person" data-id="${p.id}" class="absolute inset-0 z-[1] text-left" aria-label="${esc(t('open'))} ${esc(p.name)}">
          <span class="tile-scrim">
            <span class="flex items-center gap-1.5">
              <span class="${hero ? 'text-[26px]' : 'text-[16px]'} font-extrabold leading-none">${esc(p.name.split(' ')[0])}, ${p.age}</span>
              ${p.verified ? `<span class="h-4 w-4 text-white">${icon('check')}</span>` : ''}
            </span>
            <span class="mt-1 block text-[12px] text-white/85">${esc(job(p))} · ${esc(p.city)} · ${esc(distLabel(p.km))}</span>
            <span class="mt-2 flex flex-wrap gap-1">${tagPills(p, true)}</span>
          </span>
        </button>
        <button type="button" data-action="like-id" data-id="${p.id}" class="absolute right-3 top-3 z-[2] grid h-10 w-10 place-items-center rounded-full ${liked ? 'grad text-white like-glow' : 'bg-white/90 text-ink'}" aria-label="${esc(t('like'))} ${esc(p.name)}"><span class="h-5 w-5">${icon('heart')}</span></button>
      </article>`;
    }

    function renderEncounters() {
      const q = queue();
      if (!q.length) {
        return `<div class="px-5 h-full flex flex-col justify-center text-center">
          <div class="mx-auto w-16 h-16 rounded-3xl grad text-white grid place-items-center">${icon('cards')}</div>
          <p class="mt-4 font-bold">${esc(t('enc.empty'))}</p>
          <button type="button" data-action="review" class="mt-4 h-11 px-5 rounded-full grad text-white font-bold">${esc(t('enc.again'))}</button>
        </div>`;
      }
      const cards = q.slice(0, 2).reverse().map((p, i, arr) => encounterCard(p, i === arr.length - 1)).join('');
      return `<div class="h-full flex flex-col px-4 pt-3 pb-3">
        <div class="stack">${cards}</div>
        <div class="mt-3 flex items-center justify-center gap-5">
          <button type="button" data-action="undo" class="h-11 px-3 rounded-full text-[12px] font-bold text-slate-500 disabled:opacity-30" ${state.undo ? '' : 'disabled'}>${esc(t('undo'))}</button>
          <button type="button" id="pass-btn" data-action="swipe" data-dir="pass" class="w-16 h-16 rounded-full bg-white border border-line shadow-card grid place-items-center" aria-label="${esc(t('pass'))}"><span class="w-7 h-7">${icon('x')}</span></button>
          <button type="button" id="like-btn" data-action="swipe" data-dir="like" class="like-glow grid h-[72px] w-[72px] place-items-center rounded-full grad text-white" aria-label="${esc(t('like'))}"><span class="h-8 w-8">${icon('heart')}</span></button>
        </div>
        <p class="mt-2 text-center text-[11px] text-mute">${esc(t('enc.hint'))}</p>
      </div>`;
    }

    function encounterCard(p, top) {
      return `<article class="ecard ${top ? 'top' : 'back'}" data-id="${p.id}">
        ${monogram(p, true)}
        <div class="stamp like">${esc(t('stamp.like'))}</div>
        <div class="stamp pass">${esc(t('stamp.pass'))}</div>
        <div class="absolute left-4 top-4">${p.verified ? `<span class="inline-flex items-center gap-1 bg-white text-ink text-[11px] font-bold rounded-full px-2.5 py-1"><span class="w-3.5 h-3.5 text-brand">${icon('check')}</span>${esc(t('verified'))}</span>` : ''}</div>
        <div class="absolute right-4 top-4 bg-white/90 text-ink text-[11px] font-bold rounded-full px-2.5 py-1">${esc(distLabel(p.km))}</div>
        <div class="absolute inset-x-0 bottom-0 p-5 pt-24 text-white" style="background:linear-gradient(to top, rgba(15,23,42,.88), rgba(15,23,42,.15) 70%, transparent)">
          <h2 class="text-[28px] font-extrabold tracking-tight leading-none">${esc(p.name)}, ${p.age}</h2>
          <p class="mt-2 text-[14px] text-white/90">${esc(job(p))} · ${esc(p.city)}</p>
          <p class="mt-2 text-[13px] leading-relaxed text-white/85">${esc(bio(p))}</p>
          <p class="mt-3 flex flex-wrap gap-1.5">${tagPills(p, true)}</p>
        </div>
      </article>`;
    }

    function renderLikes() {
      const fresh = state.incoming.filter((id) => !state.matches.includes(id)).map(person).filter(Boolean);
      const matched = state.matches.map(person).filter(Boolean);
      const card = (p, mode) => `<article class="photo-card relative h-[210px] overflow-hidden rounded-[28px] shadow-card">
        ${scene(p)}
        <button type="button" data-action="person" data-id="${p.id}" class="absolute inset-0 z-[1] text-left" aria-label="${esc(t('open'))} ${esc(p.name)}">
          <span class="tile-scrim">
            <span class="block text-[16px] font-extrabold leading-none">${esc(p.name.split(' ')[0])}, ${p.age}</span>
            <span class="mt-1 block text-[12px] text-white/80">${esc(distLabel(p.km))}</span>
          </span>
        </button>
        ${mode === 'new' ? `<button type="button" data-action="like-id" data-id="${p.id}" class="absolute bottom-3 right-3 z-[2] h-8 rounded-full px-3 text-[11px] font-bold ${state.decisions[p.id] === 'like' ? 'bg-white/80 text-slate-500' : 'grad text-white'}">${esc(state.decisions[p.id] === 'like' ? t('likes.liked') : t('likes.back'))}</button>` : `<span class="absolute right-3 top-3 z-[2] rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-brand">${esc(t('likes.matches'))}</span>`}
      </article>`;
      return `<div class="px-4 pt-3">
        <h2 class="text-sm font-extrabold">${esc(t('likes.new'))}</h2>
        ${fresh.length ? `<div class="mt-2 grid grid-cols-2 gap-2.5">${fresh.map((p) => card(p, 'new')).join('')}</div>` : `<p class="mt-2 text-sm text-mute">${esc(t('likes.emptyNew'))}</p>`}
        <h2 class="mt-5 text-sm font-extrabold">${esc(t('likes.matches'))}</h2>
        ${matched.length ? `<div class="mt-2 grid grid-cols-2 gap-2.5">${matched.map((p) => card(p, 'match')).join('')}</div>` : `<p class="mt-2 text-sm text-mute">${esc(t('likes.emptyMatch'))}</p>`}
        ${footer()}
      </div>`;
    }

    function lastPreview(id) {
      const msgs = state.threads[id] || [];
      const last = msgs[msgs.length - 1];
      if (!last) return '';
      const shown = Object.assign({}, last.vars || {});
      if (String(last.key || '').indexOf('reply.') === 0) {
        const account = accountName();
        if (account) shown.name = account;
      }
      return last.key ? t(last.key, shown) : last.text;
    }

    function renderChats() {
      if (state.thread) return renderThread(state.thread);
      const matched = state.matches.map(person).filter(Boolean);
      const requests = state.safetyOnlyLiked ? '' : REQUESTS.filter((r) => !state.matches.includes(r.person) && state.decisions[r.person] !== 'like').map((r) => {
        const p = person(r.person);
        return `<button type="button" data-action="person" data-id="${p.id}" class="flex w-full gap-3 rounded-2xl border border-line bg-white p-3 text-left"><span class="h-11 w-11 shrink-0 overflow-hidden rounded-full">${monogram(p, false)}</span><span><span class="block text-sm font-bold">${esc(p.name)}</span><span class="block text-[12px] text-mute line-clamp-1">${esc(t(r.key))}</span></span></button>`;
      }).join('');
      return `<div class="px-4 pt-3">
        <h2 class="text-sm font-extrabold">${esc(t('chats.matches'))}</h2>
        ${matched.length ? `<div class="mt-3 flex gap-4 overflow-x-auto no-scrollbar">${matched.map((p) => `<button type="button" data-action="thread" data-id="${p.id}" class="w-[76px] shrink-0 text-center"><span class="relative mx-auto block h-[68px] w-[68px]"><span class="ring block h-full w-full overflow-hidden rounded-full">${monogram(p, false)}</span>${state.online[p.id] ? '<i class="absolute bottom-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500"></i>' : ''}</span><span class="mt-1.5 block truncate text-[11px] font-semibold">${esc(p.name.split(' ')[0])}</span></button>`).join('')}</div>
        <div class="mt-3 space-y-2">${matched.map((p) => `<button type="button" data-action="thread" data-id="${p.id}" class="flex w-full items-center gap-3 rounded-2xl border border-line bg-white p-3 text-left shadow-card"><span class="h-12 w-12 shrink-0 overflow-hidden rounded-2xl">${monogram(p, false)}</span><span class="min-w-0 flex-1"><span class="block truncate text-sm font-bold">${esc(p.name)}</span><span class="block truncate text-[13px] text-slate-600">${esc(lastPreview(p.id))}</span></span></button>`).join('')}</div>` : `<p class="mt-2 text-sm text-mute">${esc(t('chats.empty'))}</p>`}
        ${state.safetyOnlyLiked ? `<div class="mt-4 bg-white border border-line rounded-2xl p-3"><p class="text-sm font-bold">${esc(t('chats.requests'))}</p><p class="text-[12px] text-mute mt-1">${esc(t('chats.requestsNote'))}</p></div>` : (requests ? `<div class="mt-4"><p class="text-sm font-bold">${esc(t('chats.requests'))}</p><div class="mt-2 space-y-2">${requests}</div></div>` : '')}
        ${footer()}
      </div>`;
    }

    function renderThread(id) {
      const p = person(id);
      const msgs = state.threads[id] || [];
      return `<div class="h-full flex flex-col">
        <div class="px-3 py-2 flex items-center gap-2 border-b border-line bg-white">
          <button type="button" data-action="back-chats" class="w-10 h-10 grid place-items-center" aria-label="${esc(t('filter.close'))}"><span class="w-5 h-5">${icon('back')}</span></button>
          <button type="button" data-action="person" data-id="${id}" class="flex min-w-0 flex-1 items-center gap-2 text-left"><span class="h-9 w-9 shrink-0 overflow-hidden rounded-full">${monogram(p, false)}</span><span class="min-w-0"><span class="block font-bold text-sm truncate">${esc(p.name)}</span>${state.online[id] ? `<span class="block text-[11px] text-emerald-600">${esc(u('online'))}</span>` : ''}</span></button>
          <button type="button" data-action="call" data-mode="voice" data-id="${id}" class="w-10 h-10 rounded-full bg-slate-50 border border-line grid place-items-center" aria-label="${esc(t('call.voice'))}"><span class="w-4 h-4">${icon('phone')}</span></button>
          <button type="button" data-action="call" data-mode="video" data-id="${id}" class="w-10 h-10 rounded-full bg-slate-50 border border-line grid place-items-center" aria-label="${esc(t('call.video'))}"><span class="w-4 h-4">${icon('video')}</span></button>
        </div>
        <div id="msgs" class="flex-1 overflow-y-auto px-4 py-3 space-y-2">
          ${msgs.map((m) => {
            const shown = Object.assign({}, m.vars || {});
            if (String(m.key || '').indexOf('reply.') === 0) {
              const account = accountName();
              if (account) shown.name = account;
            }
            const text = m.key ? t(m.key, shown) : m.text;
            const mine = m.from === 'me';
            return `<div class="flex ${mine ? 'justify-end' : 'justify-start'}"><p class="max-w-[80%] rounded-2xl px-3 py-2 text-[14px] leading-relaxed ${mine ? 'grad text-white rounded-br-md' : 'bg-white border border-line rounded-bl-md'}">${esc(text)}</p></div>`;
          }).join('')}
        </div>
        <div class="px-3 pb-3">
          <div class="flex gap-2 overflow-x-auto no-scrollbar mb-2">
            <button type="button" data-action="quick" data-text="quick.hello" class="shrink-0 h-8 px-3 rounded-full bg-white border border-line text-[12px] font-semibold">${esc(t('quick.hello'))}</button>
            <button type="button" data-action="quick" data-text="quick.week" class="shrink-0 h-8 px-3 rounded-full bg-white border border-line text-[12px] font-semibold">${esc(t('quick.week'))}</button>
          </div>
          <form id="composer" class="flex gap-2">
            <input id="msg" class="flex-1 h-11 rounded-full border border-line bg-white px-4 text-sm outline-none" placeholder="${esc(t('chats.placeholder'))}" maxlength="240" autocomplete="off">
            <button class="h-11 px-4 rounded-full grad text-white text-sm font-bold" type="submit">${esc(t('chats.send'))}</button>
          </form>
        </div>
      </div>`;
    }

    function accountCard() {
      const c = regCopy();
      const me = state.me;
      if (!me.registered) {
        return `<section class="card-lilac mt-4 rounded-3xl border border-line p-4 shadow-card">
          <p class="font-extrabold">${esc(c.title)}</p>
          <p class="mt-1 text-[13px] leading-relaxed text-slate-600">${esc(c.hint)}</p>
          <button type="button" data-action="open-register" class="mt-3 h-11 w-full rounded-full grad font-bold text-white">${esc(c.save)}</button>
        </section>`;
      }
      const gender = me.gender === 'm' ? c.man : c.woman;
      const row = (label, value) => `<div class="flex items-center justify-between gap-3 border-t border-white/70 py-2"><span class="text-[13px] text-mute">${esc(label)}</span><span class="text-right text-[14px] font-bold">${esc(value)}</span></div>`;
      return `<section class="card-lilac mt-4 rounded-3xl border border-line p-4 shadow-card">
        <p class="font-extrabold text-brand">${esc(c.registered)}</p>
        ${row(c.name, me.name)}
        ${row(c.age, String(me.age))}
        ${row(c.place, me.place)}
        ${row(c.gender, gender)}
        ${row(c.email, me.email)}
      </section>`;
    }

    function avatarCopy() {
      const line = {
        en: ['Add photo', 'Change photo'],
        zh: ['添加头像', '更换头像'],
        'zh-Hant': ['新增頭像', '更換頭像'],
        ms: ['Tambah foto', 'Tukar foto'],
        es: ['Añadir foto', 'Cambiar foto'],
        fr: ['Ajouter une photo', 'Changer la photo'],
        de: ['Foto hinzufügen', 'Foto ändern'],
        pt: ['Adicionar foto', 'Alterar foto'],
        ja: ['写真を追加', '写真を変更'],
        ko: ['사진 추가', '사진 변경'],
        it: ['Aggiungi foto', 'Cambia foto'],
        nl: ['Foto toevoegen', 'Foto wijzigen'],
        pl: ['Dodaj zdjęcie', 'Zmień zdjęcie'],
        ru: ['Добавить фото', 'Сменить фото'],
        uk: ['Додати фото', 'Змінити фото'],
        tr: ['Fotoğraf ekle', 'Fotoğrafı değiştir'],
        vi: ['Thêm ảnh', 'Đổi ảnh'],
        id: ['Tambah foto', 'Ganti foto'],
        th: ['เพิ่มรูป', 'เปลี่ยนรูป'],
        ar: ['أضف صورة', 'غيّر الصورة'],
        fa: ['افزودن عکس', 'تغییر عکس'],
        he: ['הוספת תמונה', 'החלפת תמונה'],
        ur: ['تصویر شامل کریں', 'تصویر بدلیں'],
        hi: ['फ़ोटो जोड़ें', 'फ़ोटो बदलें'],
        bn: ['ছবি যোগ করুন', 'ছবি বদলান'],
        ro: ['Adaugă o poză', 'Schimbă poza'],
        el: ['Προσθήκη φωτογραφίας', 'Αλλαγή φωτογραφίας'],
        cs: ['Přidat fotku', 'Změnit fotku'],
        hu: ['Fotó hozzáadása', 'Fotó cseréje'],
        sv: ['Lägg till foto', 'Byt foto'],
        da: ['Tilføj foto', 'Skift foto'],
        fi: ['Lisää kuva', 'Vaihda kuva'],
        no: ['Legg til bilde', 'Bytt bilde'],
        fil: ['Magdagdag ng larawan', 'Palitan ang larawan'],
        sw: ['Ongeza picha', 'Badilisha picha'],
        ta: ['புகைப்படம் சேர்', 'புகைப்படம் மாற்று'],
        ne: ['फोटो थप्नुहोस्', 'फोटो बदल्नुहोस्'],
        bg: ['Добави снимка', 'Смени снимката'],
        be: ['Дадаць фота', 'Змяніць фота'],
        bs: ['Dodaj fotografiju', 'Promijeni fotografiju'],
        hr: ['Dodaj fotografiju', 'Promijeni fotografiju'],
        sk: ['Pridať fotku', 'Zmeniť fotku'],
        sr: ['Додај фотографију', 'Промени фотографију'],
        lt: ['Pridėti nuotrauką', 'Pakeisti nuotrauką'],
        lv: ['Pievienot foto', 'Mainīt foto'],
        et: ['Lisa foto', 'Vaheta foto'],
        is: ['Bæta við mynd', 'Skipta um mynd'],
        sq: ['Shto foto', 'Ndrysho foton'],
        mt: ['Żid ritratt', 'Ibdel ir-ritratt'],
        ga: ['Cuir grianghraf leis', 'Athraigh an grianghraf'],
        tg: ['Акс илова кунед', 'Аксро иваз кунед'],
        kk: ['Фото қосу', 'Фотоны ауыстыру'],
        ky: ['Сүрөт кошуу', 'Сүрөттү алмаштыруу'],
        uz: ['Foto qo‘shish', 'Fotoni almashtirish'],
        tk: ['Surat goş', 'Suraty çalşyr'],
        ka: ['ფოტოს დამატება', 'ფოტოს შეცვლა'],
        hy: ['Ավելացնել լուսանկար', 'Փոխել լուսանկարը'],
        az: ['Foto əlavə et', 'Fotonu dəyiş'],
        mn: ['Зураг нэмэх', 'Зураг солих']
      };
      const pair = line[state.lang] || line.en;
      return state.me.avatar ? pair[1] : pair[0];
    }

    function renderProfile() {
      const c = regCopy();
      const signed = !!(state.me && state.me.registered);
      const display = signed && state.me.name ? state.me.name : t('profile.you');
      const letter = esc(display.slice(0, 1).toUpperCase());
      const face = signed && state.me.avatar
        ? `<img src="${esc(state.me.avatar)}" alt="" class="h-full w-full object-cover">`
        : `<span class="grid h-full w-full place-items-center text-2xl font-extrabold">${letter}</span>`;
      return `<div class="px-4 pt-3">
        <div class="profile-hero relative w-full overflow-hidden rounded-[28px] p-5 text-left text-white shadow-card">
          <button type="button" data-action="pick-avatar" class="relative block h-20 w-20 cursor-pointer overflow-hidden rounded-[22px] bg-white/15 ring-2 ring-white/70" aria-label="${esc(avatarCopy())}">
            ${face}
            <span class="absolute bottom-1 right-1 grid h-6 w-6 place-items-center rounded-full bg-white text-[16px] font-extrabold leading-none text-brand">+</span>
          </button>
          <input id="avatar-file" type="file" accept="image/*" class="sr-only" tabindex="-1">
          <span class="relative mt-2 block text-[12px] font-semibold text-white/90">${esc(avatarCopy())}</span>
          <span class="relative mt-3 block text-2xl font-extrabold">${esc(display)}</span>
          <span class="relative mt-1 block text-[13px] text-white/80">${esc(state.me.registered ? c.registered : t('profile.member'))}</span>
          <span class="relative mt-4 flex gap-2">
            <span class="rounded-full bg-white/16 px-3 py-1 text-[12px] font-semibold">${esc(t('profile.balance', { n: state.credits }))}</span>
            ${state.premium ? '<span class="rounded-full bg-white/16 px-3 py-1 text-[12px] font-semibold">Premium</span>' : ''}
          </span>
        </div>
        ${accountCard()}
        <section class="card-rose mt-4 rounded-3xl border border-line p-4 shadow-card">
          <div class="flex items-center gap-2 text-sm font-extrabold"><span class="w-4 h-4 text-brand">${icon('shield')}</span>${esc(t('profile.safety'))}</div>
          <div class="mt-3 flex items-start gap-3">
            <div class="min-w-0 flex-1">
              <p class="font-bold text-[15px]">${esc(t('profile.control'))}</p>
              <p class="text-[13px] text-slate-600 mt-1 leading-relaxed">${esc(t('profile.controlDesc'))}</p>
            </div>
            <button type="button" role="switch" aria-checked="${state.safetyOnlyLiked}" data-action="safety" class="switch" aria-label="${esc(t('profile.control'))}"><i></i></button>
          </div>
          <div class="mt-4 pt-4 border-t border-line">
            <p class="font-bold text-[15px]">${esc(t('profile.verify'))}</p>
            <p class="text-[13px] text-slate-600 mt-1 leading-relaxed">${esc(t('profile.verifyDesc'))}</p>
            <button type="button" data-action="sheet" data-sheet="verify" class="mt-2 text-[13px] font-bold text-brand">${esc(t('profile.learn'))}</button>
          </div>
        </section>
        <section class="card-sand mt-3 rounded-3xl border border-line p-4 shadow-card">
          <div class="flex items-center justify-between">
            <p class="font-extrabold flex items-center gap-2"><span class="w-4 h-4">${icon('crown')}</span>${esc(t('profile.premium'))}</p>
            <button type="button" data-action="sheet" data-sheet="premium" class="text-[13px] font-bold text-brand">${esc(state.premium ? t('profile.premiumOn') : t('profile.previewOn'))}</button>
          </div>
          <div class="mt-4 flex items-center justify-between">
            <div>
              <p class="font-extrabold flex items-center gap-2"><span class="w-4 h-4">${icon('spark')}</span>${esc(t('profile.credits'))}</p>
              <p class="text-[13px] text-mute mt-0.5">${esc(t('profile.balance', { n: state.credits }))}</p>
            </div>
            <button type="button" data-action="sheet" data-sheet="credits" class="h-9 px-3 rounded-full border border-line text-[12px] font-bold">${esc(t('profile.learn'))}</button>
          </div>
          <div class="mt-4 pt-4 border-t border-line">
            <p class="font-bold">${esc(t('profile.boost'))}</p>
            <p class="text-[13px] text-slate-600 mt-1">${esc(t('profile.boostDesc'))}</p>
            <button type="button" data-action="boost" class="mt-3 h-10 px-4 rounded-full grad text-white text-sm font-bold">${esc(t('profile.use'))}</button>
          </div>
        </section>
        ${footer()}
      </div>`;
    }

    let paintedLang = '';
    let paintedDict = 0;
    let dictStamp = 0;

    function renderMain() {
      const lock = state.tab === 'encounters' || state.thread;
      app.classList.toggle('is-home', state.tab === 'discover');
      main.className = `flex-1 min-h-0 ${lock ? 'overflow-hidden' : 'overflow-y-auto'}`;
      const covered = !!document.getElementById('intro');
      const sameText = paintedLang === state.lang && paintedDict === dictStamp;
      if (covered && document.getElementById('look-grid') && state.tab === 'discover' && isHomePane() && sameText) {
        fillPhotos();
        return;
      }
      if (!introStarted && !introFinished && state.tab === 'discover' && isHomePane()) {
        main.innerHTML = '';
        return;
      }
      const view = {
        discover: renderDiscover,
        encounters: renderEncounters,
        chats: renderChats,
        likes: renderLikes,
        profile: renderProfile
      }[state.tab];
      main.innerHTML = view();
      paintedLang = state.lang;
      paintedDict = dictStamp;
      startNear();
      startGrid();
      if (state.tab === 'encounters') bindSwipe();
      fillPhotos();
      if (state.thread) {
        const box = document.getElementById('msgs');
        if (box) box.scrollTop = box.scrollHeight;
        const form = document.getElementById('composer');
        if (form) form.addEventListener('submit', onSend);
      }
    }

    function sheetShell(title, body) {
      return `<div class="sheet" data-action="sheet-bg">
        <div class="panel" role="dialog" aria-modal="true" aria-label="${esc(title)}">
          <div class="pt-3 px-4 pb-2 shrink-0">
            <div class="mx-auto h-1.5 w-10 rounded-full bg-slate-200"></div>
            <div class="mt-3 flex items-center justify-between">
              <h2 class="text-base font-extrabold">${esc(title)}</h2>
              <button type="button" data-action="close-sheet" class="h-9 px-3 rounded-full bg-slate-100 text-[12px] font-bold">${esc(t('filter.close'))}</button>
            </div>
          </div>
          <div class="px-4 pb-6 overflow-y-auto">${body}</div>
        </div>
      </div>`;
    }

    function renderSheet() {
      const s = state.sheet;
      if (!s) return '';
      if (s.name === 'filters') return sheetShell(t('filter.title'), filterBody());
      if (s.name === 'person') return sheetShell(person(s.id) ? person(s.id).name : '', personBody(person(s.id)));
      if (s.name === 'rename') return sheetShell(u('name'), `<label class="text-sm font-bold" for="me-name">${esc(u('name'))}</label><input id="me-name" maxlength="24" value="${esc(state.me.name)}" class="mt-2 w-full h-11 rounded-2xl border border-line px-3 text-sm outline-none"><button type="button" data-action="save-name" class="mt-4 w-full h-11 rounded-full grad text-white font-bold">${esc(u('save'))}</button>`);
      if (s.name === 'register') return sheetShell(regCopy().title, registrationForm());
      if (s.name === 'match') return sheetShell(t('match.title'), matchBody(person(s.id)));
      if (s.name === 'premium') return sheetShell(t('profile.premium'), premiumBody());
      if (s.name === 'credits') return sheetShell(t('profile.credits'), `<p class="text-sm leading-relaxed text-slate-600">${esc(t('credits.lead'))}</p><p class="mt-4 text-3xl font-extrabold">${esc(t('profile.balance', { n: state.credits }))}</p>`);
      if (s.name === 'verify') return sheetShell(t('profile.verify'), `<p class="text-sm leading-relaxed text-slate-600">${esc(t('verify.lead'))}</p>`);
      if (s.name === 'privacy') return sheetShell(t('privacy.title'), `<p class="text-sm leading-relaxed text-slate-600">${esc(t('privacy.body'))}</p>`);
      if (s.name === 'safety') return sheetShell(t('safety.title'), `<p class="text-sm leading-relaxed text-slate-600">${esc(t('safety.body'))}</p>`);
      if (s.name === 'help') return sheetShell(t('help.title'), helpBody());
      return '';
    }

    function filterBody() {
      const d = state.draft;
      const opt = (val, label) => `<button type="button" data-action="draft-gender" data-val="${val}" class="h-10 rounded-full text-[13px] font-bold border ${d.gender === val ? 'grad text-white border-transparent' : 'bg-white border-line'}">${esc(label)}</button>`;
      const distShown = state.units === 'mi' ? Math.max(1, Math.round(d.distance * 0.621371)) : d.distance;
      const unit = state.units === 'mi' ? t('mi', { n: distShown }) : t('km', { n: d.distance });
      return `<div class="space-y-5">
        <div>
          <p class="text-sm font-bold mb-2">${esc(t('filter.gender'))}</p>
          <div class="grid grid-cols-3 gap-2">${opt('all', t('filter.all'))}${opt('f', t('filter.f'))}${opt('m', t('filter.m'))}</div>
        </div>
        <div data-block="age">
          <p id="age-readout" class="text-sm font-bold">${esc(t('filter.age'))} · ${d.ageMin}–${d.ageMax}</p>
          <input data-action="age-min" type="range" min="18" max="70" value="${d.ageMin}" class="mt-3">
          <input data-action="age-max" type="range" min="18" max="70" value="${d.ageMax}" class="mt-2">
        </div>
        <div data-block="distance">
          <p id="dist-readout" class="text-sm font-bold">${esc(t('filter.distance'))} · ${esc(unit)}</p>
          <input data-action="distance" type="range" min="2" max="100" value="${d.distance}" class="mt-3">
        </div>
        <div data-block="verified" class="flex items-center justify-between gap-3">
          <div>
            <p class="text-sm font-bold">${esc(t('filter.verified'))}</p>
            <p class="text-[12px] text-mute mt-1">${esc(t('filter.verifiedHelp'))}</p>
          </div>
          <button type="button" role="switch" aria-checked="${d.verified}" data-action="draft-verified" class="switch"><i></i></button>
        </div>
        <div class="grid grid-cols-2 gap-2 pt-1">
          <button type="button" data-action="reset-draft" class="h-11 rounded-full border border-line font-bold text-sm">${esc(t('filter.reset'))}</button>
          <button type="button" data-action="apply-filters" class="h-11 rounded-full grad text-white font-bold text-sm">${esc(t('filter.apply'))}</button>
        </div>
      </div>`;
    }

    function personBody(p) {
      if (!p) return '';
      const liked = state.decisions[p.id] === 'like' || state.matches.includes(p.id);
      return `<div class="relative h-72 overflow-hidden rounded-[28px]">${scene(p)}</div>
        <h3 class="mt-3 text-xl font-extrabold">${esc(p.name)}, ${p.age}</h3>
        <p class="text-sm text-slate-600 mt-1">${esc(job(p))} · ${esc(p.city)} · ${esc(distLabel(p.km))}</p>
        ${p.verified ? `<p class="mt-2 inline-flex items-center gap-1 text-[12px] font-bold text-brand"><span class="w-4 h-4">${icon('check')}</span>${esc(t('verified'))}</p>` : ''}
        <p class="mt-3 text-sm leading-relaxed">${esc(bio(p))}</p>
        <div class="mt-4 grid grid-cols-2 gap-2">
          <button type="button" data-action="pass-id" data-id="${p.id}" class="h-11 rounded-full border border-line font-bold">${esc(t('pass'))}</button>
          <button type="button" data-action="like-id" data-id="${p.id}" class="h-11 rounded-full grad text-white font-bold">${esc(liked ? t('likes.liked') : t('like'))}</button>
        </div>`;
    }

    function matchBody(p) {
      return `<div class="text-center">
        <div class="mx-auto h-20 w-20 overflow-hidden rounded-full">${monogram(p, false)}</div>
        <p class="mt-3 text-sm leading-relaxed text-slate-600">${esc(t('match.body', { name: p.name.split(' ')[0] }))}</p>
        <button type="button" data-action="hello" data-id="${p.id}" class="mt-4 w-full h-11 rounded-full grad text-white font-bold">${esc(t('match.hello'))}</button>
        <button type="button" data-action="close-sheet" class="mt-2 w-full h-11 rounded-full border border-line font-bold">${esc(t('match.keep'))}</button>
      </div>`;
    }

    function premiumBody() {
      const items = ['premium.p1', 'premium.p2', 'premium.p3', 'premium.p4'].map((k) => `<li class="flex gap-2 text-sm"><span class="w-4 h-4 mt-0.5 text-brand shrink-0">${icon('check')}</span>${esc(t(k))}</li>`).join('');
      return `<p class="text-sm leading-relaxed text-slate-600">${esc(t('premium.lead'))}</p><ul class="mt-4 space-y-2">${items}</ul>
        <button type="button" data-action="premium" class="mt-5 w-full h-11 rounded-full grad text-white font-bold" ${state.premium ? 'disabled' : ''}>${esc(state.premium ? t('premium.done') : t('premium.cta'))}</button>`;
    }

    function helpBody() {
      return [1, 2, 3, 4].map((n) => {
        const open = state.faq === n;
        return `<div class="border-b border-line">
          <button type="button" data-action="faq" data-faq="${n}" class="w-full py-3 flex items-center justify-between gap-3 text-left" aria-expanded="${open}">
            <span class="text-sm font-bold">${esc(t('faq.' + n + 'q'))}</span>
            <span class="w-4 h-4 shrink-0 ${open ? 'rotate-90' : ''}">${icon('chev')}</span>
          </button>
          ${open ? `<p class="pb-3 text-sm leading-relaxed text-slate-600">${esc(t('faq.' + n + 'a'))}</p>` : ''}
        </div>`;
      }).join('');
    }

    function renderDrawer() {
      if (!state.drawer) return '';
      const items = LANGS.map((l) => `<button type="button" data-action="lang" data-lang="${l.id}" data-lang-item data-name="${esc(l.label + ' ' + (l.en || '') + ' ' + (l.zh || '') + ' ' + l.id)}" class="w-full h-12 px-3 rounded-2xl flex items-center justify-between ${state.lang === l.id ? 'bg-slate-50' : ''}" ${state.lang === l.id ? 'aria-current="true"' : ''}>
        <span class="font-semibold">${esc(l.label)}</span>
        ${state.lang === l.id ? `<span class="w-4 h-4 text-brand">${icon('check')}</span>` : ''}
      </button>`).join('');
      return `<div class="drawer-bg" data-action="close-drawer"><aside class="drawer open" role="dialog" aria-label="${esc(t('lang.title'))}">
        <div class="px-4 pt-8 pb-3 shrink-0">
          <h2 class="text-lg font-extrabold">${esc(t('lang.title'))}</h2>
          <p class="mt-2 text-[13px] leading-relaxed text-slate-600">${esc(t('lang.note'))}</p>
          <input id="lang-q" type="search" autocomplete="off" placeholder="${esc(t('lang.search'))}" class="mt-3 h-11 w-full rounded-2xl border border-line bg-slate-50 px-3 text-sm outline-none">
        </div>
        <div class="px-3 pb-6 overflow-y-auto min-h-0 flex-1">${items}</div>
      </aside></div>`;
    }

    function renderCall() {
      if (!state.call) return '';
      const p = person(state.call.id);
      const video = state.call.mode === 'video';
      return `<div class="call" style="background:${video ? `linear-gradient(160deg, ${p.a}, ${p.b})` : '#0F172A'}">
        <div class="px-5 pt-10 text-center">
          <p class="text-[12px] font-semibold text-white/80">${esc(video ? t('call.videoTitle') : t('call.voiceTitle'))}</p>
          <div class="mx-auto mt-6 h-24 w-24 overflow-hidden rounded-full ring-2 ring-white/40">${monogram(p, false)}</div>
          <h2 class="mt-4 text-2xl font-extrabold">${esc(p.name)}</h2>
          <p class="mt-1 text-sm text-white/80">${esc(state.call.muted ? t('call.muted') : t('call.live'))} · ${fmtTime(state.call.seconds)}</p>
        </div>
        <div class="mt-auto px-6 pb-10 grid grid-cols-3 gap-3 text-center text-[11px] font-semibold">
          <button type="button" data-action="mute" class="h-16 rounded-2xl ${state.call.muted ? 'bg-white text-ink' : 'bg-white/10'}">${esc(t('call.mute'))}</button>
          <button type="button" data-action="speaker" class="h-16 rounded-2xl ${state.call.speaker ? 'bg-white text-ink' : 'bg-white/10'}">${esc(video ? t('call.cam') : t('call.speaker'))}</button>
          <button type="button" data-action="end-call" class="h-16 rounded-2xl bg-rose-600">${esc(t('call.end'))}</button>
        </div>
      </div>`;
    }

    function fmtTime(s) {
      const m = String(Math.floor(s / 60)).padStart(2, '0');
      const r = String(s % 60).padStart(2, '0');
      return `${m}:${r}`;
    }

    const SAFARI_TEXT = {
      en: { lead: 'Open this page in Safari for more reliable controls and fuller color.', note: 'After this page is opened in Safari, the site runs as it should, and this notice stays hidden.', button: 'Open in Safari' },
      zh: { lead: '使用 Safari 浏览器打开此页面，可以更有效地操作，并获得更完整的色彩观感。', note: '此页面在 Safari 浏览器中打开后，网站即可正常运行，并且此信息保持隐藏。', button: '使用 Safari 浏览器打开' },
      'zh-Hant': { lead: '使用 Safari 瀏覽器打開此頁面，可以更有效地操作，並獲得更完整的色彩觀感。', note: '此頁面在 Safari 瀏覽器中打開後，網站即可正常運行，並且此資訊保持隱藏。', button: '使用 Safari 瀏覽器打開' },
      es: { lead: 'Abre esta página en Safari para un uso más preciso y un color más completo.', note: 'Cuando esta página se abre en Safari, el sitio funciona como debe y este aviso permanece oculto.', button: 'Abrir en Safari' },
      fr: { lead: 'Ouvrez cette page dans Safari pour une utilisation plus sûre et des couleurs plus pleines.', note: 'Une fois cette page ouverte dans Safari, le site fonctionne normalement et cet avis reste masqué.', button: 'Ouvrir dans Safari' },
      de: { lead: 'Öffnen Sie diese Seite in Safari für eine sicherere Bedienung und kräftigere Farben.', note: 'Nachdem diese Seite in Safari geöffnet wurde, läuft die Website normal und dieser Hinweis bleibt verborgen.', button: 'In Safari öffnen' },
      pt: { lead: 'Abra esta página no Safari para um uso mais seguro e cores mais vivas.', note: 'Depois de abrir esta página no Safari, o site funciona normalmente e este aviso permanece oculto.', button: 'Abrir no Safari' },
      ja: { lead: 'このページを Safari で開くと、操作が安定し、色がより豊かに見えます。', note: 'Safari で開くと、サイトは正常に動作し、この案内は表示されたままになりません。', button: 'Safari で開く' },
      ko: { lead: '이 페이지를 Safari로 열면 조작이 더 안정적이고 색이 더 온전하게 보입니다.', note: 'Safari에서 열면 사이트가 정상적으로 동작하며 이 안내는 숨겨진 상태로 유지됩니다.', button: 'Safari로 열기' },
      ar: { lead: 'افتح هذه الصفحة في Safari لتشغيل أكثر ثباتًا وألوان أغنى.', note: 'بعد فتح هذه الصفحة في Safari يعمل الموقع كما ينبغي ويبقى هذا التنبيه مخفيًا.', button: 'افتح في Safari' },
      hi: { lead: 'अधिक भरोसेमंद नियंत्रण और पूरे रंग के लिए इस पेज को Safari में खोलें।', note: 'Safari में खुलने के बाद साइट ठीक चलती है और यह सूचना छिपी रहती है।', button: 'Safari में खोलें' },
      bn: { lead: 'আরও নিশ্চিত নিয়ন্ত্রণ ও পূর্ণ রঙের জন্য এই পৃষ্ঠা Safari-তে খুলুন।', note: 'Safari-তে খুললে সাইট ঠিকমতো চলে এবং এই বার্তা লুকানো থাকে।', button: 'Safari-তে খুলুন' },
      ru: { lead: 'Откройте эту страницу в Safari, чтобы управление было точнее, а цвета полнее.', note: 'После открытия в Safari сайт работает как нужно, и это сообщение остаётся скрытым.', button: 'Открыть в Safari' },
      vi: { lead: 'Mở trang này bằng Safari để thao tác chắc hơn và màu sắc đầy đủ hơn.', note: 'Sau khi mở bằng Safari, trang chạy bình thường và thông báo này được giữ ẩn.', button: 'Mở bằng Safari' },
      tr: { lead: 'Daha güvenli kullanım ve daha dolu renkler için bu sayfayı Safari’de açın.', note: 'Sayfa Safari’de açıldıktan sonra site düzgün çalışır ve bu uyarı gizli kalır.', button: 'Safari’de aç' },
      it: { lead: 'Apri questa pagina in Safari per un uso più sicuro e colori più pieni.', note: 'Dopo l’apertura in Safari il sito funziona normalmente e questo avviso resta nascosto.', button: 'Apri in Safari' },
      th: { lead: 'เปิดหน้านี้ใน Safari เพื่อการควบคุมที่แน่นอนกว่าและสีที่ครบกว่า', note: 'เมื่อเปิดใน Safari แล้ว เว็บจะทำงานตามปกติ และข้อความนี้จะถูกซ่อนไว้', button: 'เปิดใน Safari' },
      pl: { lead: 'Otwórz tę stronę w Safari, aby obsługa była pewniejsza, a kolory pełniejsze.', note: 'Po otwarciu w Safari witryna działa normalnie, a ten komunikat pozostaje ukryty.', button: 'Otwórz w Safari' },
      uk: { lead: 'Відкрийте цю сторінку в Safari для точнішого керування та повніших кольорів.', note: 'Після відкриття в Safari сайт працює як слід, і це повідомлення лишається прихованим.', button: 'Відкрити в Safari' },
      nl: { lead: 'Open deze pagina in Safari voor betrouwbaarder gebruik en vollere kleuren.', note: 'Nadat deze pagina in Safari is geopend, werkt de site normaal en blijft deze melding verborgen.', button: 'Openen in Safari' },
      fa: { lead: 'این صفحه را در Safari باز کنید تا کنترل مطمئن‌تر و رنگ کامل‌تری داشته باشید.', note: 'پس از باز شدن در Safari، سایت درست کار می‌کند و این پیام پنهان می‌ماند.', button: 'باز کردن در Safari' },
      ms: { lead: 'Buka halaman ini dalam Safari untuk pengendalian yang lebih pasti dan warna yang lebih utuh.', note: 'Selepas dibuka dalam Safari, laman ini berjalan sebagaimana patutnya, dan notis ini kekal tersembunyi.', button: 'Buka dalam Safari' },
      id: { lead: 'Buka halaman ini di Safari agar kendali lebih pasti dan warna lebih utuh.', note: 'Setelah dibuka di Safari, situs berjalan sebagaimana mestinya dan pemberitahuan ini tetap tersembunyi.', button: 'Buka di Safari' },
      ur: { lead: 'زیادہ بھروسے مند استعمال اور مکمل رنگ کے لیے یہ صفحہ Safari میں کھولیں۔', note: 'Safari میں کھلنے کے بعد سائٹ ٹھیک چلتی ہے اور یہ اطلاع چھپی رہتی ہے۔', button: 'Safari میں کھولیں' },
      fil: { lead: 'Buksan ang pahinang ito sa Safari para sa mas tiyak na galaw at mas buong kulay.', note: 'Kapag nabuksan sa Safari, gumagana nang tama ang site at nananatiling nakatago ang abisong ito.', button: 'Buksan sa Safari' },
      sw: { lead: 'Fungua ukurasa huu kwa Safari ili udhibiti uwe thabiti na rangi iwe kamili.', note: 'Baada ya kufunguliwa kwa Safari, tovuti hufanya kazi ipasavyo na taarifa hii hubaki imefichwa.', button: 'Fungua kwa Safari' },
      ro: { lead: 'Deschideți această pagină în Safari pentru o folosire mai sigură și culori mai pline.', note: 'După deschiderea în Safari, site-ul funcționează normal, iar acest mesaj rămâne ascuns.', button: 'Deschide în Safari' },
      el: { lead: 'Ανοίξτε αυτή τη σελίδα στο Safari για πιο σταθερό χειρισμό και πληρέστερα χρώματα.', note: 'Μόλις ανοίξει στο Safari, ο ιστότοπος λειτουργεί κανονικά και αυτή η ειδοποίηση μένει κρυφή.', button: 'Άνοιγμα στο Safari' },
      hu: { lead: 'Nyissa meg ezt az oldalt Safariban a biztosabb kezelésért és a teltebb színekért.', note: 'Miután Safariban megnyílik, az oldal rendesen működik, és ez az üzenet rejtve marad.', button: 'Megnyitás Safariban' },
      sv: { lead: 'Öppna den här sidan i Safari för säkrare hantering och fylligare färg.', note: 'När sidan har öppnats i Safari fungerar webbplatsen som den ska och det här meddelandet förblir dolt.', button: 'Öppna i Safari' },
      he: { lead: 'פתחו את הדף הזה ב-Safari להפעלה יציבה יותר ולצבע מלא יותר.', note: 'אחרי הפתיחה ב-Safari האתר פועל כראוי וההודעה הזו נשארת מוסתרת.', button: 'פתיחה ב-Safari' },
      cs: { lead: 'Otevřete tuto stránku v Safari pro jistější ovládání a plnější barvy.', note: 'Po otevření v Safari web funguje, jak má, a toto oznámení zůstane skryté.', button: 'Otevřít v Safari' },
      fi: { lead: 'Avaa tämä sivu Safarissa, jotta käyttö on varmempaa ja värit täyteläisempiä.', note: 'Kun sivu on avattu Safarissa, sivusto toimii normaalisti ja tämä ilmoitus pysyy piilossa.', button: 'Avaa Safarissa' },
      da: { lead: 'Åbn denne side i Safari for sikrere betjening og fyldigere farver.', note: 'Når siden er åbnet i Safari, kører siden som den skal, og denne besked forbliver skjult.', button: 'Åbn i Safari' },
      be: { lead: 'Адкрыйце гэтую старонку ў Safari, каб кіраванне было дакладнейшым, а колеры паўнейшымі.', note: 'Пасля адкрыцця ў Safari сайт працуе як трэба, і гэтае паведамленне застаецца схаваным.', button: 'Адкрыць у Safari' },
      kk: { lead: 'Басқару сенімдірек, түс толығырақ болуы үшін бұл бетті Safari-де ашыңыз.', note: 'Safari-де ашылғаннан кейін сайт дұрыс жұмыс істейді және бұл хабар жасырын қалады.', button: 'Safari-де ашу' }
    };

    function isAppleSafari() {
      const ua = navigator.userAgent || '';
      if (/CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo|GSA\/|FBAN|FBAV|FBIOS|Instagram|Line\/|MicroMessenger|QQ\/|Telegram|Twitter|Snapchat|TikTok|Bytedance|Weibo|Alipay|Pinterest|LinkedIn|Messenger|WhatsApp|WebView|; wv/i.test(ua)) return false;
      const safari = /Safari/i.test(ua) && !/Chrome|CriOS|FxiOS|EdgiOS|OPiOS|OPT\//i.test(ua);
      if ((navigator.vendor || '') === 'Apple Computer, Inc.' && safari) return true;
      return safari && /Version\//.test(ua) && /iPhone|iPad|iPod|Macintosh/i.test(ua);
    }

    function isIphoneSafari() {
      const ua = navigator.userAgent || '';
      if (!/iPhone|iPod/.test(ua)) return false;
      if (navigator.standalone) return true;
      return isAppleSafari();
    }

    function safariPack() {
      return SAFARI_TEXT[state.lang] || SAFARI_TEXT.en;
    }

    function safariJump() {
      const protocol = location.protocol || 'https:';
      if (protocol !== 'http:' && protocol !== 'https:') return location.href;
      const scheme = protocol === 'http:' ? 'x-safari-http' : 'x-safari-https';
      return scheme + '://' + location.host + location.pathname + location.search + location.hash;
    }

    const AD_TEXT = {
      zh: { title: '今天就认识想见面的人', button: '进入主页', wait: '{n} 秒后进入' },
      'zh-Hant': { title: '今天就認識想見面的人', button: '進入主頁', wait: '{n} 秒後進入' },
      en: { title: 'Meet someone you want to see today', button: 'Enter', wait: 'Enter in {n}s' },
      ms: { title: 'Temui seseorang yang mahu anda jumpa hari ini', button: 'Masuk', wait: 'Masuk dalam {n}s' },
      id: { title: 'Temui seseorang yang ingin kamu jumpai hari ini', button: 'Masuk', wait: 'Masuk dalam {n}s' },
      ja: { title: '今日、会いたい人に出会う', button: '入る', wait: 'あと{n}秒' },
      ko: { title: '오늘 만나고 싶은 사람을 찾으세요', button: '들어가기', wait: '{n}초 후 입장' }
    };
    let entryPhase = 'safari';
    let adTick = 0;
    let adLocked = false;
    const VIONAI_MEDIA_CDN = {
      safariVideo: 'https://anniewandi26-dev.github.io/vionai/safari-date.mp4',
      safariPoster: 'https://anniewandi26-dev.github.io/vionai/safari-date.jpg',
      adVideo: 'https://anniewandi26-dev.github.io/vionai/ad-date.mp4',
      adPoster: 'https://anniewandi26-dev.github.io/vionai/ad-date.jpg'
    };
    const VIONAI_MEDIA_JSDELIVR = {
      safariVideo: 'https://cdn.jsdelivr.net/gh/anniewandi26-dev/vionai@main/safari-date.mp4',
      safariPoster: 'https://cdn.jsdelivr.net/gh/anniewandi26-dev/vionai@main/safari-date.jpg',
      adVideo: 'https://cdn.jsdelivr.net/gh/anniewandi26-dev/vionai@main/ad-date.mp4',
      adPoster: 'https://cdn.jsdelivr.net/gh/anniewandi26-dev/vionai@main/ad-date.jpg'
    };
    const VIONAI_MEDIA = Object.assign({}, VIONAI_MEDIA_CDN, window.VIONAI_MEDIA || {});

    const VIONAI_MEDIA_FALLBACKS = {
      safariVideo: [
        VIONAI_MEDIA_CDN.safariVideo,
        VIONAI_MEDIA_JSDELIVR.safariVideo
      ],
      adVideo: [
        VIONAI_MEDIA_CDN.adVideo,
        VIONAI_MEDIA_JSDELIVR.adVideo
      ],
      safariPoster: [
        (window.VIONAI_MEDIA && window.VIONAI_MEDIA.safariPoster) || VIONAI_MEDIA_CDN.safariPoster,
        VIONAI_MEDIA_CDN.safariPoster,
        VIONAI_MEDIA_JSDELIVR.safariPoster
      ],
      adPoster: [
        (window.VIONAI_MEDIA && window.VIONAI_MEDIA.adPoster) || VIONAI_MEDIA_CDN.adPoster,
        VIONAI_MEDIA_CDN.adPoster,
        VIONAI_MEDIA_JSDELIVR.adPoster
      ]
    };

    function adPack() {
      return AD_TEXT[state.lang] || AD_TEXT.en;
    }

    function mediaCandidates(kind) {
      const primary = VIONAI_MEDIA && VIONAI_MEDIA[kind];
      const list = [];
      if (primary) list.push(primary);
      (VIONAI_MEDIA_FALLBACKS[kind] || []).forEach((item) => {
        if (item && list.indexOf(item) < 0) list.push(item);
      });
      return list;
    }

    function mediaToPlayableUrl(src) {
      if (!src || String(src).indexOf('data:') !== 0) return src;
      try {
        const parts = String(src).split(',');
        const mime = ((parts[0].match(/data:([^;]+)/) || [])[1]) || 'application/octet-stream';
        const bin = atob(parts[1] || '');
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return URL.createObjectURL(new Blob([bytes], { type: mime }));
      } catch (_) {
        return src;
      }
    }

    function clearGateHost(host) {
      if (!host) return;
      try {
        if (host._slideTimer) { clearInterval(host._slideTimer); host._slideTimer = 0; }
        host.querySelectorAll('.safari-bg, .ad-frame').forEach(function (box) {
          if (box._slideTimer) { clearInterval(box._slideTimer); box._slideTimer = 0; }
        });
      } catch (_) {}
      host.querySelectorAll('video').forEach((vid) => {
        try {
          vid.pause();
          if (vid.dataset.blobUrl) {
            try { URL.revokeObjectURL(vid.dataset.blobUrl); } catch (_) {}
          }
          vid.removeAttribute('src');
          vid.load();
        } catch (_) {}
      });
      host.innerHTML = '';
      delete host.dataset.ready;
    }

    function paintPosterFallback(box, posterSrc) {
      if (!box || !posterSrc) return;
      if (String(posterSrc).indexOf('data:') === 0 || /\.(jpg|jpeg|png|webp)(\?|$)/i.test(posterSrc)) {
        box.style.backgroundImage = 'url("' + String(posterSrc).replace(/"/g, '\\"') + '")';
      }
    }

    function forceVideoSrc(vid, src) {
      // Host packers often lock the first video.src assignment; clear that lock.
      try { delete vid.__packedMediaQueued; } catch (_) { try { vid.__packedMediaQueued = 0; } catch (_) {} }
      try { vid.__packedMediaUrl = src; } catch (_) {}
      try {
        const proto = HTMLVideoElement.prototype;
        const desc = Object.getOwnPropertyDescriptor(proto, 'src');
        if (desc && desc.set && desc.set.toString().indexOf('__packedMedia') >= 0) {
          // fall through to assign after unlock
        }
      } catch (_) {}
      try { vid.removeAttribute('src'); } catch (_) {}
      vid.src = src;
      try { vid.setAttribute('src', src); } catch (_) {}
    }

    function armGateVideo(vid, kind) {
      if (!vid) return;
      let current = vid;
      const box = current.parentElement;
      const posters = mediaCandidates(kind === 'adVideo' ? 'adPoster' : 'safariPoster');
      if (posters[0]) paintPosterFallback(box, posters[0]);
      const candidates = mediaCandidates(kind || 'safariVideo');
      let idx = 0;
      const prepare = (src) => {
        const playable = mediaToPlayableUrl(src);
        if (playable && playable !== src && String(src).indexOf('data:') === 0) {
          current.dataset.blobUrl = playable;
          return playable;
        }
        return playable || src;
      };
      const wire = (node) => {
        node.muted = true;
        node.defaultMuted = true;
        node.autoplay = true;
        node.loop = true;
        node.playsInline = true;
        node.setAttribute('muted', '');
        node.setAttribute('autoplay', '');
        node.setAttribute('loop', '');
        node.setAttribute('playsinline', '');
        node.setAttribute('webkit-playsinline', '');
        node.setAttribute('x5-playsinline', '');
        if (posters[0]) node.setAttribute('poster', posters[0]);
        const kick = () => { const p = node.play(); if (p && p.catch) p.catch(() => {}); };
        node.onerror = () => { tryNext(); };
        node.addEventListener('loadeddata', kick);
        node.addEventListener('canplay', kick);
        return kick;
      };
      const tryNext = () => {
        if (idx >= candidates.length) return;
        const raw = candidates[idx++];
        // Replace the node on retries so host src-locks cannot block fallbacks.
        if (idx > 1 && current && current.parentNode) {
          const neu = current.cloneNode(false);
          neu.removeAttribute('src');
          current.parentNode.replaceChild(neu, current);
          current = neu;
        }
        try {
          current.pause();
          if (current.dataset.blobUrl) {
            try { URL.revokeObjectURL(current.dataset.blobUrl); } catch (_) {}
            delete current.dataset.blobUrl;
          }
        } catch (_) {}
        const kick = wire(current);
        forceVideoSrc(current, prepare(raw));
        try { current.load(); } catch (_) {}
        kick();
      };
      tryNext();
    }

    function armGateSlideshow(box) {
      const slides = (window.VIONAI_SLIDES && window.VIONAI_SLIDES.length ? window.VIONAI_SLIDES : (function(){var a=[],i;for(i=1;i<=10;i++)a.push('https://cdn.jsdelivr.net/gh/anniewandi26-dev/vionai@main/slides/couple-'+(i<10?'0'+i:i)+'.jpg');return a;})()).filter(Boolean);
      if (!box || !slides.length) return;
      box.querySelectorAll('.gate-slide').forEach(function (n) { n.remove(); });
      if (box._slideTimer) { clearInterval(box._slideTimer); box._slideTimer = 0; }
      const a = document.createElement('div');
      const b = document.createElement('div');
      a.className = 'gate-slide on';
      b.className = 'gate-slide';
      box.insertBefore(b, box.firstChild);
      box.insertBefore(a, box.firstChild);
      let idx = 0;
      let showA = true;
      const paint = function (el, src) {
        el.style.backgroundImage = 'url("' + String(src).replace(/"/g, '\\"') + '")';
        el.style.backgroundSize = 'cover';
        el.style.backgroundPosition = 'center';
      };
      paint(a, slides[0]);
      paint(b, slides[1 % slides.length]);
      box._slideTimer = setInterval(function () {
        idx = (idx + 1) % slides.length;
        const incoming = showA ? b : a;
        const outgoing = showA ? a : b;
        paint(incoming, slides[idx]);
        incoming.classList.add('on');
        outgoing.classList.remove('on');
        showA = !showA;
      }, 2000);
    }
    function renderAd() {
      const host = document.getElementById('ad-gate');
      if (!host) return;
      if (entryPhase !== 'ad') {
        if (adTick) { clearInterval(adTick); adTick = 0; }
        adLocked = false;
        clearGateHost(host);
        return;
      }
      const pack = adPack();
      const stamp = state.lang || 'en';
      const frame = host.querySelector('.ad-frame');
      if (!frame) {
        host.innerHTML = `<div class="ad-frame">
        <button type="button" id="ad-enter" data-action="ad-enter" class="ad-enter">${esc(pack.button)}</button>
        <div class="ad-copy">
          <p class="ad-kicker">Vionai</p>
          <p class="ad-title">${esc(pack.title)}</p>
        </div>
      </div>`;
        armGateSlideshow(host.querySelector('.ad-frame'));
      } else if (!adLocked) {
        const btn = host.querySelector('#ad-enter');
        if (btn) btn.textContent = pack.button;
        const title = host.querySelector('.ad-title');
        if (title) title.textContent = pack.title;
      }
      host.dataset.ready = stamp;
    }

    function startAdWait() {
      if (adTick || entryPhase !== 'ad') return;
      adLocked = true;
      const pack = adPack();
      const btn = document.getElementById('ad-enter');
      let left = 10;
      if (btn) {
        btn.disabled = true;
        btn.textContent = pack.wait.replace('{n}', String(left));
      }
      adTick = setInterval(() => {
        left -= 1;
        if (left > 0) {
          const live = document.getElementById('ad-enter');
          if (live) live.textContent = pack.wait.replace('{n}', String(left));
          return;
        }
        clearInterval(adTick);
        adTick = 0;
        adLocked = false;
        entryPhase = 'home';
        renderSafari();
        renderAd();
        armQuiz();
      }, 1000);
    }

    function renderSafari() {
      const host = document.getElementById('safari-gate');
      if (!host) return;
      if (entryPhase !== 'safari' || isAppleSafari()) {
        clearGateHost(host);
        return;
      }
      const pack = safariPack();
      const stamp = state.lang || 'en';
      const frame = host.querySelector('.safari-bg');
      if (!frame) {
        host.innerHTML = `<div class="safari-bg">
        <section class="safari-card" role="dialog" aria-modal="true" aria-label="Safari">
          <p class="safari-kicker">Safari</p>
          <p class="safari-lead">${esc(pack.lead)}</p>
          <p class="safari-note">${esc(pack.note)}</p>
          <button type="button" data-action="open-safari" class="safari-open">${esc(pack.button)}</button>
        </section>
      </div>`;
        armGateSlideshow(host.querySelector('.safari-bg'));
      } else if (host.dataset.ready !== stamp) {
        const lead = host.querySelector('.safari-lead');
        const note = host.querySelector('.safari-note');
        const btn = host.querySelector('[data-action="open-safari"]');
        if (lead) lead.textContent = pack.lead;
        if (note) note.textContent = pack.note;
        if (btn) btn.textContent = pack.button;
      }
      host.dataset.ready = stamp;
    }

    let safariJumped = false;
    function openInSafari() {
      const jump = safariJump();
      try { location.assign(jump); } catch (_) { location.href = jump; }
    }

    function preferSafari() {
      if (safariJumped || isAppleSafari()) return;
      const ua = navigator.userAgent || '';
      if (!/iPhone|iPad|iPod/i.test(ua)) return;
      safariJumped = true;
      openInSafari();
    }

    function renderOverlays() {
      document.getElementById('overlays').innerHTML = renderDrawer() + renderSheet() + renderCall();
      fillPhotos();
    }

    function paint(part) {
      renderTop();
      renderNav();
      if (part !== 'overlay') renderMain();
      renderOverlays();
      renderQuiz();
      renderSafari();
      renderAd();
      armQuiz();
    }

    function defaultFilters() {
      return { gender: 'all', ageMin: 18, ageMax: 40, distance: 50, verified: false };
    }

    function openFilters(focus) {
      state.draft = { ...state.filters };
      state.sheet = { name: 'filters', focus };
      paint('overlay');
      renderMain();
      const block = document.querySelector(`[data-block="${focus}"]`);
      if (block) block.scrollIntoView({ block: 'center' });
    }

    function likePerson(id, silent) {
      const p = person(id);
      if (!p || state.matches.includes(id) || state.decisions[id] === 'like') return;
      const was = state.decisions[id];
      state.decisions[id] = 'like';
      state.undo = { id, prev: was || null };
      if (!state.matches.includes(id)) {
        state.matches.unshift(id);
        if (!state.threads[id]) state.threads[id] = [];
      }
      if (state.incoming.includes(id)) state.sheet = { name: 'match', id };
      else if (!silent) toast(t('toast.like', { name: p.name.split(' ')[0] }));
      persist();
    }

    const replyTimers = {};

    function replyKey(m) {
      const raw = (m.key ? t(m.key) : (m.text || '')).toLowerCase();
      if (m.key === 'quick.week' || /coffee|café|cafe|咖啡|koffie|кофе|kahve|kawa/.test(raw)) return 'reply.coffee';
      if (m.key === 'quick.hello' || m.key === 'hello.tpl' || /^(hi|hello|hey|你好|您好|hola|bonjour|hallo|olá|ola|ciao|привет|こんにちは|안녕)/.test(raw.trim())) return 'reply.hello';
      if (/[?？]|吗|what|where|who|how|age|job|work|城市|哪里|年龄|工作|qué|quoi|was |onde|どこ|어디/.test(raw)) return 'reply.ask';
      return 'reply.chat';
    }

    function scheduleReply(id) {
      clearTimeout(replyTimers[id]);
      replyTimers[id] = setTimeout(() => {
        delete replyTimers[id];
        const p = person(id);
        if (!p || !state.matches.includes(id)) return;
        state.online[id] = true;
        const thread = state.threads[id] || (state.threads[id] = []);
        const mine = [];
        for (let i = thread.length - 1; i >= 0 && thread[i].from === 'me'; i -= 1) mine.unshift(thread[i]);
        if (!mine.length) return;
        const account = accountName();
        if (!account) return;
        const vars = { name: account, job: job(p), city: p.city };
        const keys = mine.map(replyKey).filter((k, i, arr) => arr.indexOf(k) === i).slice(0, 2);
        keys.forEach((key) => thread.push({ from: 'them', key, vars }));
        persist();
        if (state.tab === 'chats') renderMain();
      }, 3000);
    }

    function dropUnaskedReplies() {
      state.matches.forEach((id) => {
        const msgs = state.threads[id] || [];
        if (msgs.some((m) => m.from === 'me')) return;
        state.threads[id] = msgs.filter((m) => !(m.from === 'them' && String(m.key || '').indexOf('reply.') === 0));
        if (!state.threads[id].some((m) => m.from === 'them')) delete state.online[id];
      });
      persist();
    }

    function catchUpReplies() {
      dropUnaskedReplies();
      state.matches.forEach((id) => {
        const msgs = state.threads[id] || [];
        const last = msgs[msgs.length - 1];
        if (last && last.from === 'them') state.online[id] = true;
        else if (last && last.from === 'me') scheduleReply(id);
      });
    }

    function passPerson(id) {
      const p = person(id);
      if (!p || state.matches.includes(id)) return;
      const was = state.decisions[id];
      if (was === 'pass') return;
      state.decisions[id] = 'pass';
      state.undo = { id, prev: was || null };
      toast(t('toast.pass', { name: p.name.split(' ')[0] }));
      persist();
    }

    function fly(dir) {
      if (state.busy) return;
      const card = document.querySelector('.ecard.top');
      const q = queue();
      if (!card || !q.length) return;
      const id = q[0].id;
      state.busy = true;
      card.style.transition = 'transform .26s ease';
      card.style.transform = dir === 'like' ? 'translateX(130%) rotate(14deg)' : 'translateX(-130%) rotate(-14deg)';
      setTimeout(() => {
        if (dir === 'like') likePerson(id);
        else passPerson(id);
        state.deck[id] = dir;
        state.busy = false;
        paint();
      }, 250);
    }

    function bindSwipe() {
      const card = document.querySelector('.ecard.top');
      if (!card) return;
      let startX = 0;
      let dx = 0;
      let active = false;
      const like = card.querySelector('.stamp.like');
      const pass = card.querySelector('.stamp.pass');
      card.addEventListener('pointerdown', (e) => {
        if (state.busy) return;
        active = true;
        startX = e.clientX;
        card.setPointerCapture(e.pointerId);
        card.style.transition = 'none';
      });
      card.addEventListener('pointermove', (e) => {
        if (!active) return;
        dx = e.clientX - startX;
        card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
        like.style.opacity = String(Math.min(1, Math.max(0, dx / 90)));
        pass.style.opacity = String(Math.min(1, Math.max(0, -dx / 90)));
      });
      const end = () => {
        if (!active) return;
        active = false;
        if (dx > 90) fly('like');
        else if (dx < -90) fly('pass');
        else {
          card.style.transition = 'transform .2s ease';
          card.style.transform = '';
          like.style.opacity = 0;
          pass.style.opacity = 0;
        }
        dx = 0;
      };
      card.addEventListener('pointerup', end);
      card.addEventListener('pointercancel', end);
    }

    function onSend(e) {
      e.preventDefault();
      const input = document.getElementById('msg');
      const text = input.value.trim();
      if (!text || !state.thread) return;
      state.threads[state.thread] = state.threads[state.thread] || [];
      state.threads[state.thread].push({ from: 'me', text });
      input.value = '';
      persist();
      renderMain();
      renderOverlays();
      toast(t('toast.sent'));
      scheduleReply(state.thread);
    }

    function sendHello(id) {
      state.threads[id] = state.threads[id] || [];
      state.threads[id].push({ from: 'me', text: t('hello.tpl', { name: person(id).name.split(' ')[0] }) });
      persist();
      state.sheet = null;
      state.tab = 'chats';
      state.thread = id;
      paint();
      scheduleReply(id);
    }

    function startCall(mode, id) {
      state.call = { mode, id, muted: false, speaker: false, seconds: 0 };
      clearInterval(callTimer);
      callTimer = setInterval(() => {
        if (!state.call) return;
        state.call.seconds += 1;
        const note = document.querySelector('.call p.mt-1');
        if (note) note.textContent = `${state.call.muted ? t('call.muted') : t('call.live')} · ${fmtTime(state.call.seconds)}`;
      }, 1000);
      paint();
    }

    function paneQuery() {
      return new URLSearchParams(location.search);
    }

    function isHomePane() {
      return paneQuery().get('pane') !== '1';
    }

    function paneHref(extra) {
      const next = new URLSearchParams();
      next.set('pane', '1');
      next.set('lang', state.lang || 'en');
      Object.keys(extra || {}).forEach((key) => next.set(key, extra[key]));
      return location.pathname + '?' + next.toString();
    }

    function homeAnchor(extra, cls, inner, attrs) {
      const x = extra || {};
      let action = 'tab';
      let data = '';
      if (x.person) { action = 'person'; data = ' data-id="' + esc(x.person) + '"'; }
      else if (x.drawer) action = 'drawer';
      else if (x.theme) action = 'theme';
      else if (x.sheet === 'filters') { action = 'filters'; data = ' data-focus="' + esc(x.focus || 'gender') + '"'; }
      else if (x.gender) { action = 'set-gender'; data = ' data-val="' + esc(x.gender) + '"'; }
      else if (x.segment) { action = 'segment'; data = ' data-seg="' + esc(x.segment) + '"'; }
      else if (x.tab) { action = 'tab'; data = ' data-tab="' + esc(x.tab) + '"'; }
      return '<button type="button" data-action="' + action + '"' + data + ' class="' + cls + '" ' + (attrs || '') + '>' + inner + '</button>';
    }

    function openPane(extra) {
      window.open(paneHref(extra), '_blank', 'noopener');
    }

    function applyPane() {
      const q = paneQuery();
      if (q.get('pane') !== '1') return;
      const tab = q.get('tab');
      if (['discover', 'encounters', 'chats', 'likes', 'profile'].includes(tab)) state.tab = tab;
      const segment = q.get('segment');
      if (segment === 'everyone' || segment === 'forYou') state.segment = segment;
      const gender = q.get('gender');
      if (gender === 'f' || gender === 'm' || gender === 'all') state.filters.gender = gender;
      if (q.get('person')) state.sheet = { name: 'person', id: q.get('person') };
      else if (q.get('sheet') === 'filters') {
        state.draft = { ...state.filters };
        state.sheet = { name: 'filters', focus: q.get('focus') || 'gender' };
      }
      if (q.get('drawer') === 'lang') state.drawer = true;
      if (q.get('theme') === 'dark' || q.get('theme') === 'light') state.theme = q.get('theme');
    }

    function onClick(e) {
      const btn = e.target.closest('[data-action]');
      if (!btn || !app.contains(btn)) return;
      const a = btn.dataset.action;
      if (a === 'open-safari') {
        openInSafari();
        return;
      }
      if (a === 'ad-enter') {
        startAdWait();
        return;
      }
      if (a === 'pick-avatar') {
        const input = document.getElementById('avatar-file');
        if (input) input.click();
        return;
      }
      if (a === 'quiz') {
        const pick = Number(btn.dataset.pick);
        const step = state.quiz;
        if (step == null || step === 'name' || pick < 0 || pick > 3) return;
        state.quizAnswers[step] = pick;
        if (step < 4) {
          state.quiz = step + 1;
          renderQuiz();
          return;
        }
        if (pick === 0) {
          state.quiz = 'name';
          renderQuiz();
          return;
        }
        finishQuiz();
        return;
      }
      if (a === 'open-register') {
        state.sheet = { name: 'register' };
        renderOverlays();
        return;
      }
      if (a === 'save-register') {
        const result = readRegistration();
        const err = document.getElementById('reg-error');
        if (result.error) {
          if (err) err.textContent = result.error;
          return;
        }
        saveRegistration(result);
        const fromQuiz = state.quiz != null;
        state.sheet = null;
        if (fromQuiz) finishQuiz();
        toast(regCopy().registered);
        paint();
        return;
      }
      if (a === 'tab') {
        state.scroll[state.tab] = main.scrollTop;
        state.tab = btn.dataset.tab;
        state.thread = null;
        state.sheet = null;
        paint();
        main.scrollTop = state.scroll[state.tab] || 0;
      } else if (a === 'segment') {
        state.segment = btn.dataset.seg;
        persist();
        renderMain();
      } else if (a === 'drawer') {
        state.drawer = true;
        renderOverlays();
      } else if (a === 'close-drawer' && e.target === btn) {
        state.drawer = false;
        renderOverlays();
        renderTop();
      } else if (a === 'lang') {
        rememberManualLang(btn.dataset.lang);
        state.drawer = false;
        paint();
      } else if (a === 'theme') {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('vionai-theme', state.theme); } catch (err) { /* private mode */ }
        renderTop();
      } else if (a === 'set-gender') {
        state.filters.gender = btn.dataset.val === 'm' ? 'm' : 'f';
        persist();
        renderMain();
      } else if (a === 'filters') {
        openFilters(btn.dataset.focus || 'gender');
      } else if (a === 'close-sheet' || (a === 'sheet-bg' && e.target === btn)) {
        state.sheet = null;
        renderOverlays();
      } else if (a === 'sheet') {
        state.sheet = { name: btn.dataset.sheet };
        state.faq = null;
        renderOverlays();
      } else if (a === 'draft-gender') {
        state.draft.gender = btn.dataset.val;
        refreshSheet();
      } else if (a === 'draft-verified') {
        state.draft.verified = !state.draft.verified;
        refreshSheet();
      } else if (a === 'reset-draft' || a === 'reset-filters') {
        state.draft = defaultFilters();
        if (a === 'reset-filters') {
          state.filters = defaultFilters();
          state.sheet = null;
          persist();
          paint();
        } else refreshSheet();
      } else if (a === 'apply-filters') {
        state.filters = { ...state.draft };
        state.sheet = null;
        persist();
        paint();
      } else if (a === 'swipe') {
        fly(btn.dataset.dir);
      } else if (a === 'undo') {
        if (!state.undo) return;
        const { id, prev } = state.undo;
        if (prev) state.decisions[id] = prev;
        else delete state.decisions[id];
        delete state.deck[id];
        clearTimeout(replyTimers[id]);
        delete replyTimers[id];
        delete state.online[id];
        if (state.matches.includes(id) && state.incoming.includes(id) && prev !== 'like') {
          state.matches = state.matches.filter((x) => x !== id);
        }
        state.undo = null;
        persist();
        toast(t('toast.undo'));
        paint();
      } else if (a === 'like-id') {
        const id = btn.dataset.id;
        likePerson(id);
        if (!person(id)) return;
        if (!state.matches.includes(id)) state.matches.unshift(id);
        if (!state.threads[id]) state.threads[id] = [];
        state.decisions[id] = 'like';
        releaseSpot(id);
        state.sheet = null;
        state.tab = 'chats';
        state.thread = id;
        persist();
        paint();
      } else if (a === 'pass-id') {
        passPerson(btn.dataset.id);
        state.deck[btn.dataset.id] = 'pass';
        state.sheet = null;
        paint();
      } else if (a === 'person') {
        state.sheet = { name: 'person', id: btn.dataset.id };
        renderOverlays();
      } else if (a === 'review') {
        state.deck = {};
        state.undo = null;
        persist();
        paint();
      } else if (a === 'thread') {
        state.thread = btn.dataset.id;
        renderMain();
      } else if (a === 'back-chats') {
        state.thread = null;
        renderMain();
      } else if (a === 'quick') {
        const id = state.thread;
        state.threads[id] = state.threads[id] || [];
        state.threads[id].push({ from: 'me', text: t(btn.dataset.text), key: btn.dataset.text });
        persist();
        renderMain();
        toast(t('toast.sent'));
        scheduleReply(id);
      } else if (a === 'hello') {
        sendHello(btn.dataset.id);
      } else if (a === 'safety') {
        state.safetyOnlyLiked = !state.safetyOnlyLiked;
        persist();
        renderMain();
      } else if (a === 'premium') {
        if (!state.premium) {
          state.premium = true;
          state.credits += 40;
          persist();
          toast(t('toast.premium'));
        }
        paint();
      } else if (a === 'boost') {
        if (state.credits < 5) toast(t('toast.credits'));
        else {
          state.credits -= 5;
          persist();
          toast(t('toast.boost'));
          renderMain();
          renderTop();
        }
      } else if (a === 'save-name') {
        const input = document.getElementById('me-name');
        const name = (input && input.value || '').trim().slice(0, 24);
        if (!name) return;
        saveAccountName(name);
        state.sheet = null;
        persist();
        paint();
      } else if (a === 'faq') {
        const n = Number(btn.dataset.faq);
        state.faq = state.faq === n ? null : n;
        refreshSheet();
      } else if (a === 'call') {
        startCall(btn.dataset.mode, btn.dataset.id);
      } else if (a === 'mute') {
        state.call.muted = !state.call.muted;
        renderOverlays();
        renderNav();
      } else if (a === 'speaker') {
        state.call.speaker = !state.call.speaker;
        renderOverlays();
        renderNav();
      } else if (a === 'end-call') {
        clearInterval(callTimer);
        state.call = null;
        paint();
      }
    }

    function refreshSheet() {
      renderOverlays();
    }

    function onInput(e) {
      if (e.target.id === 'lang-q') {
        const q = e.target.value.trim().toLowerCase();
        document.querySelectorAll('[data-lang-item]').forEach((el) => {
          const hay = (el.getAttribute('data-name') || '').toLowerCase();
          el.hidden = !!(q && !hay.includes(q));
        });
        return;
      }
      if (!state.draft) return;
      const d = state.draft;
      if (e.target.dataset.action === 'age-min') {
        d.ageMin = Math.min(Number(e.target.value), 70);
        if (d.ageMin > d.ageMax) {
          d.ageMax = d.ageMin;
          const max = document.querySelector('[data-action="age-max"]');
          if (max) max.value = String(d.ageMax);
        }
      } else if (e.target.dataset.action === 'age-max') {
        d.ageMax = Math.max(Number(e.target.value), 18);
        if (d.ageMax < d.ageMin) {
          d.ageMin = d.ageMax;
          const min = document.querySelector('[data-action="age-min"]');
          if (min) min.value = String(d.ageMin);
        }
      } else if (e.target.dataset.action === 'distance') {
        d.distance = Number(e.target.value);
      } else return;
      const age = document.getElementById('age-readout');
      if (age) age.textContent = `${t('filter.age')} · ${d.ageMin}–${d.ageMax}`;
      const dist = document.getElementById('dist-readout');
      if (dist) dist.textContent = `${t('filter.distance')} · ${distLabel(d.distance)}`;
    }

    function publishLang() {
      const payload = {
        lang: state.lang,
        auto: !!state.langAuto,
        ip: state.ip || '',
        at: Date.now()
      };
      try { localStorage.setItem('vionai-lang-sync', JSON.stringify(payload)); } catch (err) { /* private mode */ }
      try {
        if (!window.__vionaiLangBc) window.__vionaiLangBc = new BroadcastChannel('vionai-lang');
        window.__vionaiLangBc.postMessage(payload);
      } catch (err) { /* this browser has no channel */ }
    }

    function applySharedLang(data) {
      if (!data || supported(data.lang) !== data.lang) return;
      const book = langBook();
      if (data.auto === false) {
        if (state.ip && data.ip !== state.ip) return;
        if (state.ip && data.ip === state.ip && book[state.ip] !== data.lang) {
          book[state.ip] = data.lang;
          delete book._pending;
          delete book._pendingIp;
          writeLangBook(book);
        }
        if (state.lang === data.lang && !state.langAuto && !state.drawer) return;
        state.lang = data.lang;
        state.langAuto = false;
        state.drawer = false;
        paint();
        return;
      }
      if (state.ip && typeof book[state.ip] === 'string') {
        const own = supported(book[state.ip]);
        if (state.lang !== own || state.langAuto) {
          state.lang = own;
          state.langAuto = false;
          state.drawer = false;
          paint();
        }
        return;
      }
      if (state.ip && data.ip && data.ip !== state.ip) return;
      if (state.lang === data.lang && !!state.langAuto === !!data.auto) return;
      state.lang = data.lang;
      state.langAuto = !!data.auto;
      state.drawer = false;
      paint();
    }

    function pullSharedLang() {
      let data = null;
      try { data = JSON.parse(localStorage.getItem('vionai-lang-sync') || 'null'); } catch (err) { data = null; }
      applySharedLang(data);
    }

    try {
      window.__vionaiLangBc = new BroadcastChannel('vionai-lang');
      window.__vionaiLangBc.onmessage = (e) => applySharedLang(e.data);
    } catch (err) { /* this browser has no channel */ }

    window.addEventListener('storage', (e) => {
      if (e.key !== 'vionai-lang-ip' && e.key !== 'vionai-lang-sync') return;
      pullSharedLang();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible') return;
      pullSharedLang();
      if (state.regionState !== 'ready') retryRegion();
    });

    document.addEventListener('click', onClick);
    document.addEventListener('change', (e) => {
      const input = e.target;
      if (!input || input.id !== 'avatar-file' || !input.files || !input.files[0]) return;
      const file = input.files[0];
      if (!/^image\//.test(file.type)) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const size = 320;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const scale = Math.max(size / img.width, size / img.height);
          const w = img.width * scale;
          const h = img.height * scale;
          ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
          saveAvatar(canvas.toDataURL('image/jpeg', 0.82));
          paint();
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', (e) => {
      if (state.tab !== 'encounters' || state.sheet || state.drawer || state.call) return;
      if (e.key === 'ArrowRight') fly('like');
      if (e.key === 'ArrowLeft') fly('pass');
    });

    function jumpedLang() {
      const code = paneQuery().get('lang');
      if (!code || supported(code) !== code) return '';
      return code;
    }

    function regionRecord(raw) {
      if (!raw) return null;
      const cc = String(raw.country_code || raw.country || '').toUpperCase();
      if (!/^[A-Z]{2}$/.test(cc)) return null;
      return { ip: raw.ip || '', city: raw.city || '', country_code: cc };
    }

    function readJsonp(url) {
      return new Promise((resolve, reject) => {
        const cb = 'vionai_ip_' + Math.random().toString(36).slice(2);
        const s = document.createElement('script');
        const timer = setTimeout(() => done(new Error('timeout')), 7000);
        function done(err, data) {
          clearTimeout(timer);
          try { delete window[cb]; } catch (e) { /* already gone */ }
          if (s.parentNode) s.remove();
          if (err) reject(err);
          else resolve(data);
        }
        window[cb] = (data) => done(null, data);
        s.onerror = () => done(new Error('jsonp'));
        s.src = url + (url.indexOf('?') >= 0 ? '&' : '?') + 'callback=' + cb;
        document.head.appendChild(s);
      });
    }

    async function readRegion() {
      try {
        const res = await fetch('https://ipwho.is/');
        if (res.ok) {
          const data = await res.json();
          const hit = data && data.success !== false ? regionRecord(data) : null;
          if (hit) return hit;
        }
      } catch (err) { /* try the next lookup */ }
      try {
        const res = await fetch('https://ipinfo.io/json');
        if (res.ok) {
          const data = await res.json();
          const hit = regionRecord({ ip: data.ip, city: data.city, country_code: data.country });
          if (hit) return hit;
        }
      } catch (err) { /* try the next lookup */ }
      try {
        const res = await fetch('https://get.geojs.io/v1/ip/geo.json');
        if (res.ok) {
          const data = await res.json();
          const hit = regionRecord({ ip: data.ip, city: data.city, country_code: data.country_code });
          if (hit) return hit;
        }
      } catch (err) { /* try the saved region */ }
      try {
        const data = await readJsonp('http://ip-api.com/json/');
        const hit = regionRecord({ ip: data && data.query, city: data && data.city, country_code: data && data.countryCode });
        if (hit) return hit;
      } catch (err) { /* file pages can still use the saved region */ }
      try {
        return regionRecord(JSON.parse(localStorage.getItem('vionai-region') || 'null'));
      } catch (err) {
        return null;
      }
    }

    function cachedRegion() {
      try { return regionRecord(JSON.parse(localStorage.getItem('vionai-region') || 'null')); }
      catch (err) { return null; }
    }

    async function detectRegion() {
      restore();
      const cached = cachedRegion();
      const carried = jumpedLang();
      state.langReady = false;
      if (cached && cached.country_code) {
        const book = langBook();
        const manual = cached.ip && typeof book[cached.ip] === 'string';
        state.country = cached.country_code;
        state.region = [cached.city, cached.country_code].filter(Boolean).join(' · ');
        state.units = cached.country_code === 'US' ? 'mi' : 'km';
        state.lang = manual ? supported(book[cached.ip]) : languageForCountry(cached.country_code);
        state.langAuto = !manual;
        state.langReady = true;
      } else {
        state.lang = carried || 'en';
        state.langAuto = !carried;
      }
      state.theme = localStorage.getItem('vionai-theme') === 'dark' ? 'dark' : 'light';
      applyPane();
      paint();
      try {
        const data = await readRegion();
        if (data && data.country_code) {
          try { localStorage.setItem('vionai-region', JSON.stringify(data)); } catch (err) { /* private mode */ }
          const bits = [data.city, data.country_code].filter(Boolean);
          state.region = bits.join(' · ');
          state.regionState = 'ready';
          state.units = data.country_code === 'US' ? 'mi' : 'km';
          state.country = data.country_code;
          applyIpAccount(data.ip);
          const manual = state.ip && typeof langBook()[state.ip] === 'string';
          const next = languageForThisIp(data.country_code);
          const changed = next !== state.lang;
          state.lang = next;
          state.langAuto = !manual && !(state.ip && typeof langBook()[state.ip] === 'string');
          paint();
          publishLang();
          if (state.langAuto && changed) toast(t('lang.auto'));
          if (window.syncIntroTitle) window.syncIntroTitle();
          return;
        } else {
          state.regionState = 'off';
        }
      } catch (err) {
        state.regionState = 'off';
      }
      pullSharedLang();
      paint();
      if (window.syncIntroTitle) window.syncIntroTitle();
    }

    let regionRetry = false;
    async function retryRegion() {
      if (state.regionState === 'ready' || regionRetry) return;
      regionRetry = true;
      try {
        const data = await readRegion();
        if (!data || !data.country_code) return;
        try { localStorage.setItem('vionai-region', JSON.stringify(data)); } catch (err) { /* private mode */ }
        const bits = [data.city, data.country_code].filter(Boolean);
        state.region = bits.join(' · ');
        state.regionState = 'ready';
        state.units = data.country_code === 'US' ? 'mi' : 'km';
        state.country = data.country_code;
        applyIpAccount(data.ip);
        const manual = state.ip && typeof langBook()[state.ip] === 'string';
        const next = languageForThisIp(data.country_code);
        const changed = next !== state.lang;
        state.lang = next;
        state.langAuto = !manual;
        paint();
        publishLang();
        if (state.langAuto && changed) toast(t('lang.auto'));
      } finally {
        regionRetry = false;
      }
    }

    function genderOf(id) {
      const person = PEOPLE.find((row) => row.id === id);
      return person && person.gender === 'm' ? 'm' : 'f';
    }

    function phraseOf(dict, en) {
      if (!dict || !dict.phrase) return '';
      if (dict.phrase[en]) return dict.phrase[en];
      const and = en.split(' and ');
      if (and.length === 2) {
        const right = and[1].replace(/\.$/, '');
        if (dict.phrase[and[0]] && dict.phrase[right]) return dict.phrase[and[0]] + dict.join + dict.phrase[right] + '.';
      }
      const then = en.split(', then ');
      if (then.length === 2) {
        const right = then[1].replace(/\.$/, '');
        if (dict.phrase[then[0]] && dict.phrase[right]) return dict.phrase[then[0]] + dict.then + dict.phrase[right] + '.';
      }
      return '';
    }

    function jobOf(dict, en, gender) {
      const raw = dict.job && dict.job[en];
      if (!raw) return '';
      const bits = String(raw).split('|');
      return bits.length === 1 ? bits[0] : (gender === 'm' ? bits[1] : bits[0]);
    }

    function applyDictionaries() {
      const all = window.VIONAI_DICT || {};
      const bag = Object.assign({}, I18N.en, COPY.en, MORE.en, LEAD.en, ROSTER.en);
      window.VIONAI_MISS = {};
      Object.keys(all).forEach((lang) => {
        const dict = all[lang];
        if (dict.meta && !LANGS.some((l) => l.id === lang)) {
          LANGS.push({ id: lang, label: dict.meta.label, short: dict.meta.short, rtl: !!dict.meta.rtl, en: dict.meta.en, zh: dict.meta.zh });
          UI[lang] = dict.ui;
          Object.keys(dict.tags || {}).forEach((k) => { if (TAGS[k]) TAGS[k][lang] = dict.tags[k]; });
          if (dict.cc) Object.assign(COUNTRY_LANG, dict.cc);
        }
        if (!I18N[lang]) I18N[lang] = {};
        if (dict.screen) Object.keys(dict.screen).forEach((k) => { if (!I18N[lang][k]) I18N[lang][k] = dict.screen[k]; });
        if (dict.gap) Object.assign(I18N[lang], dict.gap);
        if (lang === 'en' || lang === 'zh') return;
        const miss = [];
        Object.keys(bag).forEach((key) => {
          if (key.indexOf('job.') !== 0 && key.indexOf('bio.') !== 0) return;
          const already = (COPY[lang] && COPY[lang][key]) || (MORE[lang] && MORE[lang][key]) || (LEAD[lang] && LEAD[lang][key]) || (ROSTER[lang] && ROSTER[lang][key]) || I18N[lang][key];
          if (already) return;
          const id = key.slice(key.indexOf('.') + 1);
          const value = key.indexOf('job.') === 0 ? jobOf(dict, bag[key], genderOf(id)) : phraseOf(dict, bag[key]);
          if (!value) miss.push(key);
          else I18N[lang][key] = value;
        });
        Object.keys(I18N.en).forEach((key) => { if (!I18N[lang][key]) miss.push(key); });
        if (miss.length) window.VIONAI_MISS[lang] = miss;
      });
      lockCountryLang();
      keepWorldLangs();
    }

    const WORLD_LANGS = ['en', 'zh', 'zh-Hant', 'es', 'fr', 'de', 'pt', 'ja', 'ko', 'ar', 'hi', 'bn', 'ru', 'vi', 'tr', 'it', 'th', 'pl', 'uk', 'nl', 'fa', 'ms', 'id', 'ur', 'fil', 'sw', 'ro', 'el', 'hu', 'sv', 'he', 'cs', 'fi', 'da', 'be', 'kk'];
    const WORLD_FALLBACK = { no: 'da', ky: 'ru', tg: 'ru', uz: 'ru', tk: 'ru', mn: 'ru', az: 'tr', sk: 'cs' };

    function keepWorldLangs() {
      const allow = {};
      WORLD_LANGS.forEach((id) => { allow[id] = 1; });
      const byId = {};
      LANGS.forEach((lang) => { byId[lang.id] = lang; });
      LANGS.length = 0;
      WORLD_LANGS.forEach((id) => { if (byId[id]) LANGS.push(byId[id]); });
      Object.keys(COUNTRY_LANG).forEach((cc) => {
        let lang = COUNTRY_LANG[cc];
        if (!allow[lang]) lang = WORLD_FALLBACK[lang] || 'en';
        if (!allow[lang]) lang = 'en';
        COUNTRY_LANG[cc] = lang;
      });
    }

    const INTRO_LINE = {
      en: 'Vionai Dating', zh: 'Vionai 交友', 'zh-Hant': 'Vionai 交友',
      es: 'Vionai Citas', fr: 'Vionai Rencontres', de: 'Vionai Dating', pt: 'Vionai Encontros',
      ja: 'Vionai 出会い', ko: 'Vionai 만남', it: 'Vionai Incontri', nl: 'Vionai Daten',
      ro: 'Vionai Întâlniri', pl: 'Vionai Randki', ru: 'Vionai Знакомства', uk: 'Vionai Знайомства',
      be: 'Vionai Знаёмствы', bg: 'Vionai Запознанства', bs: 'Vionai Upoznavanje', cs: 'Vionai Seznamka',
      hr: 'Vionai Upoznavanje', sk: 'Vionai Zoznamka', sr: 'Vionai Упознавање',
      sv: 'Vionai Dejting', da: 'Vionai Dating', no: 'Vionai Dating', fi: 'Vionai Deittailu',
      hu: 'Vionai Ismerkedés', el: 'Vionai Γνωριμίες', tr: 'Vionai Tanışma',
      lt: 'Vionai Pažintys', lv: 'Vionai Iepazīšanās', et: 'Vionai Tutvused', is: 'Vionai Stefnumót',
      sq: 'Vionai Takime', mt: 'Vionai Ħruġ', ga: 'Vionai Dátaí',
      ar: 'Vionai تعارف', fa: 'Vionai آشنایی', he: 'Vionai היכרויות', ur: 'Vionai دوستی',
      hi: 'Vionai डेटिंग', bn: 'Vionai পরিচিতি', ne: 'Vionai चिनजान', ta: 'Vionai அறிமுகம்',
      id: 'Vionai Kencan', ms: 'Vionai Janji temu', vi: 'Vionai Hẹn hò', th: 'Vionai นัดเดต', fil: 'Vionai Pakikipagkilala',
      kk: 'Vionai Танысу', ky: 'Vionai Таанышуу', tg: 'Vionai Шиносоӣ', uz: 'Vionai Tanishuv', tk: 'Vionai Tanyşlyk',
      az: 'Vionai Tanışlıq', ka: 'Vionai გაცნობა', hy: 'Vionai Ծանոթություն', mn: 'Vionai Танилцал', sw: 'Vionai Kuchumbiana'
    };

    function introLine() {
      return INTRO_LINE[state.lang] || INTRO_LINE.en;
    }

    function playIntro() {
      introStarted = true;
      introFinished = true;
      const box = document.getElementById('intro');
      if (box) box.remove();
      try { sessionStorage.setItem('vionai-tab', '1'); } catch (err) { /* private mode */ }
      paint();
      armQuiz();
    }

        document.getElementById('main').addEventListener('scroll', () => {
      if (photoScroll) return;
      photoScroll = requestAnimationFrame(() => { photoScroll = 0; moreGrid(); fillVisible(); });
    }, { passive: true });

    setInterval(() => { ensureShownPhotos(); }, 1200);

    if (isAppleSafari()) entryPhase = 'ad';
    try {
      if (typeof window.__vionaiHideBoot === 'function') window.__vionaiHideBoot();
    } catch (_boot) {}
    playIntro();
    renderSafari();
    renderAd();
    preferSafari();
    setTimeout(function () {
      try {
        document.querySelectorAll('.safari-bg').forEach(function (box) { armGateSlideshow(box); });
        document.querySelectorAll('.ad-frame').forEach(function (box) { armGateSlideshow(box); });
      } catch (_e) {}
    }, 300);
    applyDictionaries();
    let langPasses = 0;
    const finishLangs = () => {
      langPasses += 1;
      if (!(window.VIONAI_QUIZ && window.VIONAI_DICT && window.VIONAI_ADD)) {
        if (langPasses < 600) setTimeout(finishLangs, 40);
        return;
      }
      installExtra();
      dictStamp += 1;
      applyDictionaries();
      paint();
      if (window.syncIntroTitle) window.syncIntroTitle();
    };
    finishLangs();
    beginLangVisit();
    setInterval(markLangVisit, 3000);
    detectRegion();
    armQuiz();

