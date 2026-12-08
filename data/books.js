window.SITE_DATA = {
  author: {
    zh: "李行素",
    en: "Xingsu Li",
    locationZh: "北京",
    locationEn: "Beijing",
    bioZh: [
      "李行素，现居北京，以摄影集与长期系列的方式记录城市空间的细微结构与日常节律。",
      "关注高速现代都市边缘那些缓慢、离线、被主流视野忽略的公共生活与时间褶皱。"
    ],
    bioEn: [
      "Xingsu Li is a photographer based in Beijing, working primarily through photobooks and long-term series that examine the quiet structures and everyday rhythms of urban space.",
      "His work looks toward the slower, offline corners of the contemporary city—marginal ecologies and folds of time overlooked by the mainstream gaze."
    ],
    links: [
      { label: "Email", value: "your-email@example.com", href: "mailto:your-email@example.com" },
      { label: "GitHub", value: "github.com/your-username", href: "https://github.com" }
    ]
  },

  books: [
    {
      id: "the-fold",
      number: "01",
      titleZh: "褶皱",
      titleEn: "THE FOLD",
      subtitleZh: "北京公园里的折叠时间",
      subtitleEn: "Folded Time in Beijing’s Parks",
      locationZh: "北京",
      locationEn: "Beijing",
      coordinates: "39°54'N 116°23'E",
      year: "2026",
      cover: "DSCF3045-edited.jpg",
      assetBase: "assets/the-fold",
      excerptZh: "在北京，两种时间共享着同一套地理坐标。穿过一道普通的公园门，另一层折叠的空间便悄然展开。",
      excerptEn: "In Beijing, two kinds of time share the same geographic coordinates. Step through an ordinary park gate, and another folded layer of space quietly opens.",
      introZh: [
        "在北京，两种时间共享着同一套地理坐标。",
        "墙外是属于年轻人的城市：由屏幕、日程表、通勤路线和不断加速的生存惯性构成。时间在这里被精细切分，人被压缩进效率与产出的逻辑里，在密集的连接中保持着高度的孤立。",
        "而穿过一道普通的公园门，另一层折叠的空间便悄然展开。这里几乎见不到青壮年的身影，也几乎脱离了互联网的引力。它由老人与幼童共同占据，运转着一套更古老、以日照和身体为刻度的时钟——树荫下的合唱与二胡、湖边的野泳与垂钓、夜色里一盏孤灯围起的牌局、无需消费即可成立的聚集。没有算法，没有目的，一切都以一种近乎固执的宁静自洽地存在着。",
        "作为一个习惯了墙外节奏的年轻人，步入其中往往伴随着一种轻微的失重感。我只能隔着树干、栏杆或人群的背影去凝视它——像一个误入平行宇宙的旁观者。这片被主流视野忽略的边缘生态，不仅呈现了北京隐晦的另一面，也如同一面安静的镜子：它的和谐与松弛，反照出的或许正是我们所处之处的某种匮乏与失落。"
      ],
      introEn: [
        "In Beijing, two kinds of time share the same geographic coordinates.",
        "Outside the wall lies the city of the young, built of screens, schedules, commuting routes, and the accelerating inertia of survival. Time here is finely subdivided. People are compressed into the logic of efficiency and output, and remain deeply isolated amid dense networks of connection.",
        "Step through an ordinary park gate, and another folded layer of space quietly opens. Young adults are almost absent here, and the gravity of the internet barely reaches in. The space is shared by the elderly and small children, and it runs on an older clock, one measured by sunlight and the body: choruses and erhu in the shade, wild swimming and fishing by the lake, card games gathered under a single bare bulb at night, gatherings that require no spending. No algorithms, no purpose. Everything persists in an almost stubborn, self-contained calm.",
        "As a young person accustomed to the tempo outside, I often feel a slight weightlessness on entering. I can only observe it from behind tree trunks, railings, or the backs of strangers, like a bystander who has wandered into a parallel universe. Overlooked by the mainstream gaze, this marginal ecology not only reveals a veiled side of Beijing but also acts as a quiet mirror: its harmony and ease reflect, perhaps, a certain scarcity and sense of loss in the world we inhabit."
      ],
      // Exact editorial sequence matching the printed photobook (29 plates)
      sequence: [
        { layout: "classic", file: "DSCF3470-edited.jpg" },
        { layout: "left", file: "DSCF2934-edited.jpg" },
        { layout: "classic", file: "DSCF3189-edited.jpg" },
        { layout: "full", file: "DSCF3045-edited.jpg" },
        { layout: "diptych", files: ["DSCF3431-edited.jpg", "DSCF3432-edited.jpg"] },

        { layout: "full", file: "DSCF3373-edited.jpg" },
        { layout: "right", file: "DSCF3302-edited.jpg" },
        { layout: "left", file: "DSCF3407-edited.jpg" },
        { layout: "intimate", file: "DSCF3414-edited.jpg" },
        { layout: "classic", file: "DSCF3649-edited.jpg" },
        { layout: "diptych", files: ["DSCF3458-edited.jpg", "DSCF3464-edited.jpg"] },
        { layout: "right", file: "DSCF3377-edited.jpg" },

        { layout: "full", file: "DSCF3318-edited.jpg" },
        { layout: "left", file: "DSCF2910-edited.jpg" },
        { layout: "classic", file: "DSCF3367-edited.jpg" },
        { layout: "right", file: "DSCF3484-edited.jpg" },
        { layout: "classic", file: "DSCF3485-edited.jpg" },
        { layout: "intimate", file: "DSCF3482-edited.jpg" },
        { layout: "left", file: "L1031473_Edited.jpg" },
        { layout: "intimate", file: "DSCF3517-edited.jpg" },
        { layout: "classic", file: "DSCF3773-edited.jpg" },

        { layout: "classic", file: "L1031486_Edited.jpg" },
        { layout: "right", file: "DSCF3655-edited.jpg" },
        { layout: "full", file: "DSCF3688-edited.jpg" },
        { layout: "classic", file: "DSCF4193-edited.jpg" },
        { layout: "intimate", file: "DSCF4182-edited.jpg" },
        { layout: "full", file: "DSCF4030-edited.jpg" }
      ]
    },
    {
      id: "pragues-breath",
      number: "02",
      titleZh: "布拉格的呼吸",
      titleEn: "PRAGUE’S BREATH",
      subtitleZh: "慢、记忆与日常的重复",
      subtitleEn: "Slowness, Memory, and Repetition",
      locationZh: "布拉格",
      locationEn: "Prague",
      coordinates: "50°05'N 14°25'E",
      year: "2026",
      cover: "L1031102_Edited.jpg",
      assetBase: "assets/pragues-breath",
      excerptZh: "我无意将布拉格呈现为一幅静止的历史图景，而是将它视作一个呼吸着的有机体——在自然、建筑与人的日常交汇处，观察城市轻缓的起伏与重复。",
      excerptEn: "Rather than presenting Prague as a static historical image, I photograph it as a living organism—tracing the quiet intersections of nature, architecture, and everyday human presence.",
      introZh: [
        "米兰·昆德拉曾写道：“慢与记忆之间，快与遗忘之间，存在着某种隐秘的联系。”在这组作品中，我正是循着慢、记忆与重复之间的关系去接近布拉格。作为一座历经逾千年沉淀的城市，布拉格的过往并不仅仅留存于纪念碑与建筑地标之中，也栖息在更安静的片刻里，在它轻缓的起伏之间。",
        "我无意将布拉格呈现为一幅静止的历史图景，或是一处明信片式的旅行目的地，而是将它视作一个呼吸着的有机体来拍摄。我的目光停留在自然、建筑与人的在场之间那些微妙的交汇处——在那里，城市漫长的历史与自然的节律、平凡的当代日常相遇。我试图去感受并捕捉布拉格的呼吸：河流、树木、桥梁、公园与散落的光影碎片，共同构成了同一种视觉语言。透过这些元素，我观察着这座城市如何在持续流动之中，又一次次回到熟悉的节律里。",
        "对我而言，布拉格的呼吸既不宏大，也无意表演。它细微、循环往复，常常容易被忽略。它浮现在人与自然于公共城市空间里安静共处的缝隙中，宛如植物本身的吐纳。这些照片试图放慢“观看”这一行为本身，远离奇观，回到那些平凡的日常片刻——正是在这些片刻里，一座城市显露出它内在的节律。",
        "借由追寻这些恒久而循环的图景，这组作品邀请观者进入一种近乎冥想的凝视。它促使我们去思考：记忆并非只被封存在历史遗迹里，也同样寄居在日常反复出现的细微姿态之中——而那正是宁静与幸福的根源。从这个意义上说，这组作品延续了昆德拉那句温柔的箴言：幸福，是对重复的渴望。"
      ],
      introEn: [
        "Milan Kundera once wrote, “There is a secret bond between slowness and memory, between speed and forgetting.” In this series, I approach Prague through this relationship between slowness, memory, and repetition. As a city shaped by more than a millennium of history, Prague carries its past not only in monuments and architectural landmarks, but also in quieter moments, in its gentle rise and fall.",
        "Rather than presenting Prague as a static historical image or a postcard-like destination, I photograph it as a living organism. My attention is drawn to the delicate intersections between nature, architecture, and human presence—places where the city’s long history meets the rhythms of nature and ordinary contemporary life. I seek to feel and capture the breath of Prague, where rivers, trees, bridges, parks, and fragments of light become part of the same visual language. Through these elements, I observe how the city continues to shift while also returning to familiar patterns.",
        "For me, Prague’s breath is neither grand nor performative. It is subtle, cyclical, and often easy to overlook. It appears in the quiet coexistence of people and nature within shared urban spaces, just like how the plants breathe. These photographs are an attempt to slow down the act of looking, to move away from spectacle, and to return to the ordinary moments through which a city reveals its inner rhythm.",
        "By tracing these enduring and circular patterns, this series invites the viewer into a meditative form of attention. It asks us to consider how memory is held not only in historical sites, but also in the repeated gestures of everyday life, which is the root of peacefulness and happiness. In this sense, the work extends Kundera’s gentle truth: that happiness is the longing for repetition."
      ],
      sequence: [
        { layout: "full", file: "L1031321_Edited.jpg" },
        { layout: "classic", file: "L1031341_Edited.jpg" },
        { layout: "left", file: "L1031222_Edited.jpg" },
        { layout: "right", file: "L1031338_Edited.jpg" },
        { layout: "classic", file: "L1031106_Edited.jpg" },
        { layout: "intimate", file: "L1031103_Edited.jpg" },
        { layout: "classic", file: "L1031132_Edited.jpg" },
        { layout: "full", file: "L1031102_Edited.jpg" },
        { layout: "left", file: "L1031088_Edited.jpg" },
        { layout: "right", file: "L1031361_Edited.jpg" },
        { layout: "classic", file: "L1031294_Edited.jpg" },
        { layout: "intimate", file: "L1031257_Edited.jpg" },
        { layout: "left", file: "L1031215_Edited.jpg" },
        { layout: "right", file: "L1031216_Edited.jpg" },
        { layout: "classic", file: "L1031345_Edited.jpg" },
        { layout: "left", file: "L1031384_Edited.jpg" },
        { layout: "classic", file: "L1031353_Edited.jpg" },
        { layout: "square-diptych", files: ["L1031053_Edited.jpg", "L1031054_Edited.jpg"] },
        { layout: "square-diptych", files: ["L1031059_Edited.jpg", "L1031126_Edited.jpg"] },
        { layout: "intimate", file: "L1031426_Edited.jpg" },
        { layout: "diptych", files: ["L1031241_Edited.jpg", "L1031244_Edited.jpg"] },
        { layout: "full", file: "L1031357_Edited.jpg" }
      ]
    }
  ]
};
