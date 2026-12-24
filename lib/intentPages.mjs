// Search-intent pages (board task lp-twebaudit04-i2, brief
// docs/briefs/lp-twebaudit04-discovery.md). Two pages, four languages each.
// Each page answers one question warmly, links the essay and ends with one
// step-in button. Plain .mjs so the node checks in scripts/ and e2e/ read the
// same copy the pages render.
//
// Copy status: EN drafted in the essay's voice from the essay's own facts.
// ZH/TH are AI-drafted from the essay's zh/th terms and wait for a native read
// (AGENTS.md; Johannes, 10 Dec 2026). Until then INTENT_LOCALES leaves them out:
// zh/th visitors get the English page. After the read, add the language there and
// in public/llms.txt.
//
// A paragraph is a string, or [bold lead, rest] for the three gestures.

/** @typedef {string | [string, string]} Para */
/** @typedef {{ h2?: string, paras: Para[] }} Section */
/** @typedef {{ title: string, description: string, h1: string, tagline: string, sections: Section[], essayLead: string, ctaLead: string }} IntentCopy */

export const INTENT_KEYS = /** @type {const} */ (["innerParts", "ifsApp"]);

/** Languages whose copy is signed off and live. */
export const INTENT_LOCALES = /** @type {readonly string[]} */ (["en", "de"]);

export const INTENT_SLUGS = {
  innerParts: "journaling-with-inner-parts",
  ifsApp: "ifs-inspired-journaling-app",
};

export const AUTHOR = {
  "@type": "Person",
  name: "Johannes Kagerer",
  url: "https://johanneskagerer.de",
};

/** @type {Record<"innerParts" | "ifsApp", Record<"en" | "de" | "zh" | "th", IntentCopy>>} */
export const INTENT_COPY = {
  innerParts: {
    en: {
      title: "Journaling with your inner parts — a gentle way in",
      description:
        "A warm, simple way to journal with the different voices inside you: each part writes in its own words, is heard, and finds its place.",
      h1: "Journaling with your inner parts",
      tagline: "A gentle way to let every voice inside you have its say.",
      sections: [
        {
          paras: [
            "Most of us know the feeling: one part of you wants to rest, another wants to get everything done, a third is quietly worried. Journaling with your inner parts gives each of these voices its own page. Instead of writing about yourself, you write as the part that is loudest today, in its words and at its tempo.",
          ],
        },
        {
          h2: "How it feels in practice",
          paras: [
            "You begin wherever you are. Perhaps the tired one writes first. You let it speak in the first person, and the AI listens the way a patient editor listens: it reflects back what was actually said and asks the next honest question. Often a part settles the moment it is heard.",
          ],
        },
        {
          h2: "Journal, relate, integrate",
          paras: [
            ["Journal.", "You write as whoever is loudest today. First person, in its words, at its tempo."],
            ["Relate.", "The AI mirrors back what this voice said, with warmth and without improving it. Often this is the first time a part is simply heard."],
            ["Integrate.", "Then the quieter work: what does this part protect? What does it need? What does it want the rest of you to know? Little by little, the parts learn that they live in the same house."],
          ],
        },
        {
          h2: "What grows from it",
          paras: [
            "When each voice can speak as itself, you begin to see the whole family inside you more clearly. You learn what a part protects, what it needs, and how the parts can share the same house with more ease. The slowness is part of the method: you stay the one who notices, at your own pace.",
            "This is a journaling practice, and it can sit gently alongside any therapy.",
          ],
        },
      ],
      essayLead:
        "The practice grew out of seven years with one manuscript, the memoir Learning to Arrive. For the whole story and the definition, read:",
      ctaLead:
        "agenticjournaling is a quiet, private place for this practice, in your language, at your own pace.",
    },
    de: {
      title: "Journaling mit deinen inneren Anteilen – ein sanfter Einstieg",
      description:
        "Ein warmer, einfacher Weg, mit den verschiedenen Stimmen in dir zu schreiben: Jeder Anteil schreibt in seinen eigenen Worten, wird gehört und findet seinen Platz.",
      h1: "Journaling mit deinen inneren Anteilen",
      tagline: "Ein sanfter Weg, jeder Stimme in dir ihr eigenes Wort zu geben.",
      sections: [
        {
          paras: [
            "Die meisten von uns kennen das: Ein Teil von dir will ausruhen, ein anderer alles erledigen, ein dritter macht sich leise Sorgen. Journaling mit deinen inneren Anteilen gibt jeder dieser Stimmen ihre eigene Seite. Statt über dich zu schreiben, schreibst du als der Anteil, der heute am lautesten ist – in seinen Worten und in seinem Tempo.",
          ],
        },
        {
          h2: "Wie es sich in der Praxis anfühlt",
          paras: [
            "Du beginnst dort, wo du gerade bist. Vielleicht schreibt zuerst der Müde. Du lässt ihn in der ersten Person sprechen, und die KI hört zu wie eine geduldige Lektorin: Sie spiegelt, was tatsächlich gesagt wurde, und stellt die nächste ehrliche Frage. Oft kommt ein Anteil zur Ruhe, sobald er gehört wird.",
          ],
        },
        {
          h2: "Schreiben, Begegnen, Integrieren",
          paras: [
            ["Schreiben.", "Du schreibst als der Anteil, der heute am lautesten ist. In der ersten Person, mit seinen Worten, in seinem Tempo."],
            ["Begegnen.", "Die KI spiegelt mit Wärme, was diese Stimme gesagt hat, und lässt es, wie es ist. Oft ist es das erste Mal, dass ein Anteil einfach gehört wird."],
            ["Integrieren.", "Dann die stillere Arbeit: Was beschützt dieser Anteil? Was braucht er? Was möchte er dem Rest von dir sagen? Nach und nach lernen die Anteile, dass sie im selben Haus wohnen."],
          ],
        },
        {
          h2: "Was daraus wächst",
          paras: [
            "Wenn jede Stimme als sie selbst sprechen darf, siehst du die ganze Familie in dir klarer. Du lernst, was ein Anteil beschützt, was er braucht und wie die Anteile leichter miteinander leben können. Die Langsamkeit gehört zur Methode: Du bleibst der Mensch, der wahrnimmt, in deinem Tempo.",
            "Das hier ist eine Journaling-Praxis, die jede Therapie behutsam begleiten kann.",
          ],
        },
      ],
      essayLead:
        "Die Praxis ist aus sieben Jahren mit einem Manuskript gewachsen, dem Memoir Learning to Arrive. Die ganze Geschichte und die Definition findest du hier:",
      ctaLead:
        "agenticjournaling ist ein stiller, privater Ort für diese Praxis, in deiner Sprache, in deinem Tempo.",
    },
    zh: {
      title: "与你的内在部分一起写日记——一种温和的开始",
      description:
        "一种温暖而简单的方式，与你内在的不同声音一起写日记：每个部分用自己的话书写，被听见，并找到自己的位置。",
      h1: "与你的内在部分一起写日记",
      tagline: "一种温和的方式，让你内在的每一个声音都能说出自己的话。",
      sections: [
        {
          paras: [
            "我们大多都熟悉这种感觉：一部分的你想休息，另一部分想把所有事情做完，还有一部分在悄悄担心。与内在部分一起写日记，就是给每一个声音一页属于它自己的纸。你不是在写关于自己的事，而是以今天最响亮的那个部分的身份来写——用它的话，按它的节奏。",
          ],
        },
        {
          h2: "实际写起来是什么感觉",
          paras: [
            "从你此刻所在的地方开始。也许是疲惫的那个部分先写。你让它用第一人称说话，而 AI 像一位耐心的编辑那样倾听：它把真正说出的话映照回来，并提出下一个诚实的问题。很多时候，一个部分一被听见，就安定下来了。",
          ],
        },
        {
          h2: "书写、相遇、整合",
          paras: [
            ["书写。", "以今天最响亮的那个部分的身份来写：用第一人称，用它的话语，按它的节奏。"],
            ["相遇。", "AI 温暖地映照这个声音说了什么，让它保持原样。这常常是一个部分第一次被单纯地听见。"],
            ["整合。", "然后是更安静的功课：这个部分在守护什么？它需要什么？它希望你的其余部分知道什么？渐渐地，各个部分学会住在同一个家里。"],
          ],
        },
        {
          h2: "由此生长出的",
          paras: [
            "当每个声音都能以它自己的身份说话，你会更清楚地看见内在的整个家庭。你会了解一个部分在守护什么、需要什么，以及各个部分怎样更自在地共处。慢，正是方法的一部分：你始终是那个觉察的人，按你自己的节奏。",
          ],
        },
      ],
      essayLead:
        "这个练习源自一部写了七年的书稿——回忆录《Learning to Arrive》。完整的故事和定义，请读：",
      ctaLead:
        "agenticjournaling 是一个安静、私密的地方，供你进行这项练习，用你的语言，按你的节奏。",
    },
    th: {
      title: "เขียนบันทึกกับส่วนต่าง ๆ ภายในตัวคุณ — จุดเริ่มต้นที่อ่อนโยน",
      description:
        "วิธีที่อบอุ่นและเรียบง่ายในการเขียนบันทึกกับเสียงต่าง ๆ ภายในตัวคุณ แต่ละส่วนได้เขียนด้วยถ้อยคำของตัวเอง ได้รับการรับฟัง และได้พบที่ทางของมัน",
      h1: "เขียนบันทึกกับส่วนต่าง ๆ ภายในตัวคุณ",
      tagline: "วิธีที่อ่อนโยนในการให้ทุกเสียงภายในตัวคุณได้พูดในแบบของมันเอง",
      sections: [
        {
          paras: [
            "หลายคนคุ้นเคยกับความรู้สึกนี้ ส่วนหนึ่งของคุณอยากพัก อีกส่วนอยากทำทุกอย่างให้เสร็จ และอีกส่วนกำลังกังวลอยู่เงียบ ๆ การเขียนบันทึกกับส่วนต่าง ๆ ภายในตัวคุณ คือการให้แต่ละเสียงมีหน้ากระดาษของตัวเอง แทนที่จะเขียนเกี่ยวกับตัวเอง คุณเขียนในนามของส่วนที่ดังที่สุดในวันนี้ ด้วยถ้อยคำและจังหวะของมัน",
          ],
        },
        {
          h2: "เมื่อลงมือเขียนจริง ๆ",
          paras: [
            "เริ่มจากตรงที่คุณอยู่ตอนนี้ บางทีส่วนที่เหนื่อยล้าอาจเขียนก่อน คุณให้มันพูดในสรรพนามบุรุษที่หนึ่ง และ AI ก็รับฟังเหมือนบรรณาธิการผู้อดทน สะท้อนสิ่งที่ถูกพูดออกมาจริง ๆ และถามคำถามที่ซื่อตรงข้อถัดไป บ่อยครั้งส่วนหนึ่งจะสงบลงทันทีที่ได้รับการรับฟัง",
          ],
        },
        {
          h2: "เขียน พบกัน หลอมรวม",
          paras: [
            ["เขียน", "เขียนในนามของส่วนที่ดังที่สุดในวันนี้ ด้วยสรรพนามบุรุษที่หนึ่ง ด้วยถ้อยคำและจังหวะของมัน"],
            ["พบกัน", "AI สะท้อนสิ่งที่เสียงนี้พูดอย่างอบอุ่น และปล่อยให้มันเป็นอย่างที่มันเป็น บ่อยครั้งนี่คือครั้งแรกที่ส่วนหนึ่งได้รับการรับฟังอย่างแท้จริง"],
            ["หลอมรวม", "จากนั้นคืองานที่เงียบกว่า ส่วนนี้ปกป้องอะไรอยู่ มันต้องการอะไร มันอยากให้ส่วนอื่น ๆ ของคุณรู้อะไร ค่อย ๆ ส่วนต่าง ๆ ได้เรียนรู้ว่าพวกมันอยู่ในบ้านหลังเดียวกัน"],
          ],
        },
        {
          h2: "สิ่งที่งอกงามจากการเขียน",
          paras: [
            "เมื่อแต่ละเสียงได้พูดในฐานะตัวมันเอง คุณจะเริ่มเห็นครอบครัวทั้งหมดภายในตัวคุณชัดขึ้น คุณได้เรียนรู้ว่าส่วนหนึ่งปกป้องอะไร ต้องการอะไร และส่วนต่าง ๆ จะอยู่ร่วมกันอย่างสบายใจขึ้นได้อย่างไร ความช้าคือส่วนหนึ่งของวิธีการ คุณยังคงเป็นผู้สังเกต ตามจังหวะของคุณเอง",
          ],
        },
      ],
      essayLead:
        "แนวปฏิบัตินี้เติบโตมาจากต้นฉบับเล่มเดียวที่ใช้เวลาเขียนเจ็ดปี คือบันทึกความทรงจำ Learning to Arrive อ่านเรื่องราวทั้งหมดและคำนิยามได้ที่",
      ctaLead:
        "agenticjournaling คือพื้นที่เงียบสงบและเป็นส่วนตัวสำหรับแนวปฏิบัตินี้ ในภาษาของคุณ ตามจังหวะของคุณ",
    },
  },
  ifsApp: {
    en: {
      title: "An IFS-inspired journaling app for your inner parts",
      description:
        "agenticjournaling is a journaling app inspired by the parts language of Internal Family Systems (IFS): your inner parts write in their own voice, and the AI listens.",
      h1: "An IFS-inspired journaling app",
      tagline: "Parts language, a listening AI, and a quiet place that stays yours.",
      sections: [
        {
          paras: [
            "Internal Family Systems, often shortened to IFS, describes the mind as a family of parts, each with its own history, its own fears and its own job. agenticjournaling takes inspiration from that way of seeing and turns it into a daily journaling practice: each part gets to write in the first person and be heard as itself.",
          ],
        },
        {
          h2: "What the app does",
          paras: [
            "You open the room and write as the part that is present. The AI mirrors back what that voice said, with care and as it was said, and asks the question that helps the part say its next true sentence. Over time, you get to know your parts: what they protect, what they need, and what they want you to know.",
          ],
        },
        {
          h2: "Where the agency lives",
          paras: [
            "In many AI journaling tools, the software does the noticing for you. Here the agency belongs to your inner parts. The AI holds the space and keeps its role small, so the insight stays yours.",
          ],
        },
        {
          h2: "A journaling practice, held with care",
          paras: [
            "agenticjournaling is inspired by IFS and stays a practice of writing and self-reflection. It is independent of the IFS Institute and its trainings, and it accompanies therapy rather than replacing it. If you work with a therapist, it can sit gently alongside that work.",
          ],
        },
        {
          h2: "Private, in your language",
          paras: ["A quiet, private place, in English, German, Chinese and Thai, at your own pace."],
        },
      ],
      essayLead:
        "Johannes Kagerer found this practice while writing his memoir Learning to Arrive. Read where it comes from:",
      ctaLead: "If you'd like to meet your parts on the page, the door is open.",
    },
    de: {
      title: "Eine IFS-inspirierte Journaling-App für deine inneren Anteile",
      description:
        "agenticjournaling ist eine Journaling-App, inspiriert von der Sprache der Anteile aus Internal Family Systems (IFS): Deine inneren Anteile schreiben mit eigener Stimme, und die KI hört zu.",
      h1: "Eine IFS-inspirierte Journaling-App",
      tagline: "Die Sprache der Anteile, eine zuhörende KI und ein stiller Ort, der dir gehört.",
      sections: [
        {
          paras: [
            "Internal Family Systems, kurz IFS, beschreibt die Psyche als eine Familie von Anteilen: jeder mit eigener Geschichte, eigenen Ängsten, eigener Aufgabe. agenticjournaling lässt sich von dieser Sichtweise inspirieren und macht daraus eine tägliche Journaling-Praxis: Jeder Anteil darf in der ersten Person schreiben und als er selbst gehört werden.",
          ],
        },
        {
          h2: "Was die App macht",
          paras: [
            "Du öffnest den Raum und schreibst als der Anteil, der gerade da ist. Die KI spiegelt mit Sorgfalt, was diese Stimme gesagt hat, so wie sie es gesagt hat, und stellt die Frage, die dem Anteil hilft, seinen nächsten wahren Satz zu sagen. Mit der Zeit lernst du deine Anteile kennen: was sie beschützen, was sie brauchen und was sie dich wissen lassen möchten.",
          ],
        },
        {
          h2: "Wo die Agency liegt",
          paras: [
            "In vielen KI-Journaling-Tools übernimmt die Software das Wahrnehmen für dich. Hier gehört die Agency deinen inneren Anteilen. Die KI hält den Raum und bleibt in ihrer Rolle klein, damit die Erkenntnis deine bleibt.",
          ],
        },
        {
          h2: "Eine Journaling-Praxis, mit Sorgfalt gehalten",
          paras: [
            "agenticjournaling ist von IFS inspiriert und bleibt eine Praxis des Schreibens und der Selbstreflexion. Die App ist unabhängig vom IFS Institute und seinen Ausbildungen und begleitet eine Therapie, statt sie zu ersetzen. Wenn du mit einer Therapeutin oder einem Therapeuten arbeitest, kann sie diese Arbeit behutsam ergänzen.",
          ],
        },
        {
          h2: "Privat, in deiner Sprache",
          paras: ["Ein stiller, privater Ort – auf Deutsch, Englisch, Chinesisch und Thai, in deinem Tempo."],
        },
      ],
      essayLead:
        "Johannes Kagerer hat diese Praxis gefunden, während er sein Memoir Learning to Arrive schrieb. Lies, woher sie kommt:",
      ctaLead: "Wenn du deinen Anteilen auf der Seite begegnen möchtest, steht die Tür offen.",
    },
    zh: {
      title: "一款受 IFS 启发、陪伴你内在部分的日记应用",
      description:
        "agenticjournaling 是一款受内在家庭系统（IFS）“部分”语言启发的日记应用：你的内在部分用自己的声音书写，AI 在一旁倾听。",
      h1: "一款受 IFS 启发的日记应用",
      tagline: "关于“部分”的语言、一个倾听的 AI，以及一个属于你的安静之所。",
      sections: [
        {
          paras: [
            "内在家庭系统（Internal Family Systems，简称 IFS）把心灵描述为一个由“部分”组成的家庭：每个部分有自己的历史、自己的恐惧、自己的职责。agenticjournaling 从这种视角中获得启发，把它变成一种日常的日记练习：每个部分都可以用第一人称书写，并作为它自己被听见。",
          ],
        },
        {
          h2: "这款应用做什么",
          paras: [
            "你打开房间，以此刻在场的那个部分的身份书写。AI 细心地映照这个声音说了什么，保持它原本的样子，并提出能帮助这个部分说出下一句真话的问题。慢慢地，你会认识你的各个部分：它们在守护什么、需要什么，以及想让你知道什么。",
          ],
        },
        {
          h2: "能动性在哪里",
          paras: [
            "在许多 AI 日记工具里，是软件替你去觉察。在这里，能动性属于你的内在部分。AI 守护这个空间，并让自己的角色保持很小，好让洞见始终属于你。",
          ],
        },
        {
          h2: "一种被细心守护的日记练习",
          paras: [
            "agenticjournaling 受 IFS 启发，始终是一种书写与自我反思的练习。它独立于 IFS Institute 及其培训，是心理治疗的陪伴，而不是替代。如果你正在与治疗师合作，它可以温和地与那份工作并行。",
          ],
        },
        {
          h2: "私密，用你的语言",
          paras: ["一个安静、私密的地方，提供中文、英文、德文和泰文，按你的节奏。"],
        },
      ],
      essayLead: "Johannes Kagerer 在写作回忆录《Learning to Arrive》的过程中发现了这个练习。读一读它从何而来：",
      ctaLead: "如果你想在纸页上与你的各个部分相遇，门一直开着。",
    },
    th: {
      title: "แอปบันทึกที่ได้แรงบันดาลใจจาก IFS สำหรับส่วนต่าง ๆ ภายในตัวคุณ",
      description:
        "agenticjournaling คือแอปบันทึกที่ได้แรงบันดาลใจจากภาษาของ “ส่วนต่าง ๆ” ใน Internal Family Systems (IFS) ส่วนต่าง ๆ ภายในตัวคุณเขียนด้วยเสียงของตัวเอง และ AI รับฟัง",
      h1: "แอปบันทึกที่ได้แรงบันดาลใจจาก IFS",
      tagline: "ภาษาของ “ส่วนต่าง ๆ” AI ที่รับฟัง และพื้นที่เงียบสงบที่เป็นของคุณ",
      sections: [
        {
          paras: [
            "Internal Family Systems หรือ IFS มองจิตใจเป็นครอบครัวของ “ส่วนต่าง ๆ” แต่ละส่วนมีประวัติของตัวเอง ความกลัวของตัวเอง หน้าที่ของตัวเอง agenticjournaling ได้แรงบันดาลใจจากมุมมองนี้ และนำมาเป็นแนวปฏิบัติการเขียนบันทึกในทุกวัน แต่ละส่วนได้เขียนในสรรพนามบุรุษที่หนึ่ง และได้รับการรับฟังในฐานะตัวมันเอง",
          ],
        },
        {
          h2: "แอปนี้ทำอะไร",
          paras: [
            "คุณเปิดห้อง แล้วเขียนในนามของส่วนที่อยู่ตรงนั้นในขณะนี้ AI สะท้อนสิ่งที่เสียงนี้พูดอย่างใส่ใจ ตามที่มันพูดออกมา และถามคำถามที่ช่วยให้ส่วนนั้นพูดประโยคจริงประโยคถัดไปได้ เมื่อเวลาผ่านไป คุณจะได้รู้จักส่วนต่าง ๆ ของคุณ ว่าพวกมันปกป้องอะไร ต้องการอะไร และอยากให้คุณรู้อะไร",
          ],
        },
        {
          h2: "ความเป็นผู้กระทำอยู่ที่ใด",
          paras: [
            "ในเครื่องมือบันทึก AI หลายตัว ซอฟต์แวร์เป็นผู้สังเกตแทนคุณ ที่นี่ ความเป็นผู้กระทำเป็นของส่วนต่าง ๆ ภายในตัวคุณ AI ดูแลพื้นที่และรักษาบทบาทของตัวเองให้เล็ก เพื่อให้ความเข้าใจยังคงเป็นของคุณ",
          ],
        },
        {
          h2: "แนวปฏิบัติการเขียนบันทึกที่ได้รับการดูแลอย่างใส่ใจ",
          paras: [
            "agenticjournaling ได้แรงบันดาลใจจาก IFS และยังคงเป็นแนวปฏิบัติของการเขียนและการทบทวนตนเอง แอปนี้เป็นอิสระจาก IFS Institute และหลักสูตรของสถาบัน เป็นเพื่อนร่วมทางของการบำบัด ไม่ใช่สิ่งที่มาแทนที่ หากคุณกำลังทำงานกับนักบำบัด แอปนี้ก็อยู่เคียงข้างงานนั้นได้อย่างอ่อนโยน",
          ],
        },
        {
          h2: "เป็นส่วนตัว ในภาษาของคุณ",
          paras: ["พื้นที่เงียบสงบและเป็นส่วนตัว มีให้ใช้ในภาษาไทย อังกฤษ เยอรมัน และจีน ตามจังหวะของคุณ"],
        },
      ],
      essayLead: "Johannes Kagerer ค้นพบแนวปฏิบัตินี้ระหว่างเขียนบันทึกความทรงจำ Learning to Arrive อ่านว่ามันมาจากไหน:",
      ctaLead: "หากคุณอยากพบกับส่วนต่าง ๆ ของคุณบนหน้ากระดาษ ประตูเปิดรออยู่",
    },
  },
};

const BASE = "https://agenticjournaling.com";

/** Path of an intent page in a locale (en unprefixed, like the essay). */
export function intentPath(locale, key) {
  const slug = INTENT_SLUGS[key];
  return locale === "en" ? `/${slug}` : `/${locale}/${slug}`;
}

/** schema.org WebPage for one intent page, author Johannes. */
export function intentJsonLd(locale, key) {
  const t = INTENT_COPY[key][locale];
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${BASE}${intentPath(locale, key)}#webpage`,
    url: `${BASE}${intentPath(locale, key)}`,
    name: t.h1,
    headline: t.title,
    description: t.description,
    inLanguage: locale,
    author: AUTHOR,
    isPartOf: { "@type": "WebSite", "@id": `${BASE}/#website`, name: "agenticjournaling", url: BASE },
    about: { "@id": `${BASE}/#app` },
  });
}
