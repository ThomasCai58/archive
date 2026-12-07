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
    }
  ]
};
