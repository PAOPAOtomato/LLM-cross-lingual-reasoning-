import { useState } from "react";

// Reconstructed sample data from MMLU-ProX dataset (from HuggingFace viewer)
// Same question_id across all languages = semantically parallel
const sampleData = [
  {
    question_id: 0,
    category: "math",
    src: "abstract_algebra",
    answer: "A",
    answer_index: 0,
    variants: {
      EN: {
        question: "The symmetric group $S_n$ has $\\factorial{n}$ elements, hence it is not true that $S_{10}$ has 10 elements. Find the characteristic of the ring 2Z.",
        options: ["0", "30", "3", "10", "12", "50", "2", "100", "20", "5"],
        cot: "A: Let's think step by step. A characteristic of a ring R is $n$ if the statement $ka = 0$ for all $a \\in 2Z$ implies that $k$ is a multiple of $n$. Suppose that $ka = 0$ for all $a\\in 2Z$ for some $k$. In particular $2k = 0$. Hence $k = 0$ and $n = 0$. The answer is (A)."
      },
      ZH: {
        question: "对称群 $S_n$ 有 $\\factorial{n}$ 个元素，因此 $S_{10}$ 有10个元素是不正确的。求环 2Z 的特征。",
        options: ["0", "30", "3", "10", "12", "50", "2", "100", "20", "5"],
        cot: "A：让我们逐步思考。环 R 的特征为 $n$，如果对所有 $a \\in 2Z$ 的命题 $ka = 0$ 意味着 $k$ 是 $n$ 的倍数。假设对某个 $k$，$ka = 0$ 对所有 $a\\in 2Z$ 成立。特别地 $2k = 0$。因此 $k=0$ 且 $n=0$。答案是 (A)。"
      },
      FR: {
        question: "Le groupe symétrique $S_n$ a $\\factorial{n}$ éléments, donc il n'est pas vrai que $S_{10}$ a 10 éléments. Trouvez la caractéristique de l'anneau 2Z.",
        options: ["0", "30", "3", "10", "12", "50", "2", "100", "20", "5"],
        cot: "A : Réfléchissons étape par étape. La caractéristique d'un anneau R est $n$ si l'énoncé $ka = 0$ pour tout $a \\in 2Z$ implique que $k$ est un multiple de $n$. Supposons que $ka = 0$ pour tout $a\\in 2Z$ pour un certain $k$. En particulier $2k = 0$. Donc $k=0$ et $n=0$. La réponse est (A)."
      },
      AF: {
        question: "Die simmetriese groep $S_n$ het $\\factorial{n}$ elemente, dus is dit nie waar dat $S_{10}$ 10 elemente het nie. Vind die karakteristiek van die ring 2Z.",
        options: ["0", "30", "3", "10", "12", "50", "2", "100", "20", "5"],
        cot: "A: Kom ons dink stap vir stap. 'n Karakteristiek van 'n ring R is $n$ as die stelling $ka = 0$ vir alle $a\\in 2Z$ impliseer dat $k$ 'n veelvoud van $n$ is. Veronderstel dat $ka = 0$ vir alle $a\\in 2Z$ vir 'n sekere $k$. In besonder $2k = 0$. Dus $k=0$ en $n=0$. Die antwoord is (A)."
      },
      JA: {
        question: "対称群 $S_n$ は $\\factorial{n}$ 個の要素を持つため、$S_{10}$ が10個の要素を持つというのは正しくない。環 2Z の標数を求めよ。",
        options: ["0", "30", "3", "10", "12", "50", "2", "100", "20", "5"],
        cot: "A：段階的に考えてみましょう。環 R の標数は $n$ です。これは $ka = 0$ がすべての $a \\in 2Z$ に対して成り立つとき、$k$ が $n$ の倍数であることを意味します。ある $k$ に対して $ka = 0$ がすべての $a\\in 2Z$ で成り立つと仮定します。特に $2k = 0$。したがって $k=0$ かつ $n=0$。答えは (A)。"
      },
      AR: {
        question: "مجموعة التماثل $S_n$ تحتوي على $\\factorial{n}$ عنصراً، وبالتالي ليس صحيحاً أن $S_{10}$ تحتوي على 10 عناصر. أوجد خاصية الحلقة 2Z.",
        options: ["0", "30", "3", "10", "12", "50", "2", "100", "20", "5"],
        cot: "A: دعونا نفكر خطوة بخطوة. خاصية الحلقة R هي $n$ إذا كانت العبارة $ka = 0$ لجميع $a \\in 2Z$ تعني أن $k$ هو مضاعف لـ $n$. لنفترض أن $ka = 0$ لجميع $a\\in 2Z$ لبعض $k$. على وجه الخصوص $2k = 0$. إذن $k=0$ و $n=0$. الإجابة هي (A)."
      },
      HI: {
        question: "सममित समूह $S_n$ में $\\factorial{n}$ तत्व होते हैं, इसलिए यह सत्य नहीं है कि $S_{10}$ में 10 तत्व हैं। वलय 2Z की विशेषता ज्ञात कीजिए।",
        options: ["0", "30", "3", "10", "12", "50", "2", "100", "20", "5"],
        cot: "A: आइए चरणबद्ध तरीके से सोचें। एक वलय R की विशेषता $n$ है यदि कथन $ka = 0$ सभी $a \\in 2Z$ के लिए यह दर्शाता है कि $k$, $n$ का गुणज है। मान लीजिए कि किसी $k$ के लिए $ka = 0$ सभी $a\\in 2Z$ के लिए सत्य है। विशेष रूप से $2k = 0$। अतः $k=0$ और $n=0$। उत्तर है (A)।"
      }
    }
  },
  {
    question_id: 10,
    category: "physics",
    src: "astronomy",
    answer: "E",
    answer_index: 4,
    variants: {
      EN: {
        question: "Suppose the pupil of your eye has a diameter of 5 mm and you have a telescope with an aperture of 50 cm. How much more light can the telescope gather than your eye?",
        options: ["1000 times more", "50 times more", "5000 times more", "500 times more", "10000 times more", "20000 times more", "2000 times more", "100 times more", "10 times more", "N/A"],
        cot: "A: Let's think step by step. The amount of light is proportional to the aperture area $A = \\pi D^2/4$ for a lens with diameter $D$, so the relative amounts of light between the eye with diameter 5mm and the telescope with diameter 50cm is $(50 cm)^2/(5mm)^2 = 10000$. The answer is (E)."
      },
      ZH: {
        question: "假设你的眼睛瞳孔直径为5毫米，你有一台口径为50厘米的望远镜。望远镜能比你的眼睛收集多多少光？",
        options: ["多1000倍", "多50倍", "多5000倍", "多500倍", "多10000倍", "多20000倍", "多2000倍", "多100倍", "多10倍", "不适用"],
        cot: "A：让我们逐步思考。光量与口径面积 $A = \\pi D^2/4$ 成正比，对于直径为 $D$ 的透镜，因此直径为5mm的眼睛和直径为50cm的望远镜之间的相对光量为 $(50 cm)^2/(5mm)^2 = 10000$。答案是 (E)。"
      },
      FR: {
        question: "Supposons que la pupille de votre œil ait un diamètre de 5 mm et que vous disposiez d'un télescope avec une ouverture de 50 cm. Combien de lumière en plus le télescope peut-il capter par rapport à votre œil ?",
        options: ["1000 fois plus", "50 fois plus", "5000 fois plus", "500 fois plus", "10000 fois plus", "20000 fois plus", "2000 fois plus", "100 fois plus", "10 fois plus", "N/A"],
        cot: "A : Réfléchissons étape par étape. La quantité de lumière est proportionnelle à la surface d'ouverture $A = \\pi D^2/4$ pour une lentille de diamètre $D$, donc les quantités relatives de lumière entre l'œil de diamètre 5mm et le télescope de diamètre 50cm sont $(50 cm)^2/(5mm)^2 = 10000$. La réponse est (E)."
      },
      AF: {
        question: "Gestel die pupil van jou oog het 'n deursnee van 5 mm en jy het 'n teleskoop met 'n opening van 50 cm. Hoeveel meer lig kan die teleskoop versamel as jou oog?",
        options: ["1000 keer meer", "50 keer meer", "5000 keer meer", "500 keer meer", "10000 keer meer", "20000 keer meer", "2000 keer meer", "100 keer meer", "10 keer meer", "N/A"],
        cot: "A: Kom ons dink stap vir stap. Die hoeveelheid lig is eweredig aan die openingsarea $A = \\pi D^2/4$ vir 'n lens met deursnee $D$, so die relatiewe hoeveelhede lig tussen die oog met deursnee 5mm en die teleskoop met deursnee 50cm is $(50 cm)^2/(5mm)^2 = 10000$. Die antwoord is (E)."
      },
      JA: {
        question: "目の瞳孔の直径が5mmで、口径50cmの望遠鏡があるとします。望遠鏡はあなたの目よりどれだけ多くの光を集められますか？",
        options: ["1000倍", "50倍", "5000倍", "500倍", "10000倍", "20000倍", "2000倍", "100倍", "10倍", "該当なし"],
        cot: "A：段階的に考えてみましょう。光の量は直径 $D$ のレンズの開口面積 $A = \\pi D^2/4$ に比例するので、直径5mmの目と直径50cmの望遠鏡の相対的な光量は $(50 cm)^2/(5mm)^2 = 10000$ です。答えは (E)。"
      },
      AR: {
        question: "افترض أن قطر بؤبؤ عينك يبلغ 5 مم ولديك تلسكوب بفتحة قطرها 50 سم. كم مرة أكثر من الضوء يمكن للتلسكوب جمعه مقارنة بعينك؟",
        options: ["أكثر بـ 1000 مرة", "أكثر بـ 50 مرة", "أكثر بـ 5000 مرة", "أكثر بـ 500 مرة", "أكثر بـ 10000 مرة", "أكثر بـ 20000 مرة", "أكثر بـ 2000 مرة", "أكثر بـ 100 مرة", "أكثر بـ 10 مرة", "غير متاح"],
        cot: "A: دعونا نفكر خطوة بخطوة. كمية الضوء تتناسب مع مساحة الفتحة $A = \\pi D^2/4$ لعدسة بقطر $D$، لذا الكميات النسبية للضوء بين العين بقطر 5 مم والتلسكوب بقطر 50 سم هي $(50 cm)^2/(5mm)^2 = 10000$. الإجابة هي (E)."
      },
      HI: {
        question: "मान लीजिए कि आपकी आँख की पुतली का व्यास 5 मिमी है और आपके पास 50 सेमी के छिद्र वाला एक दूरबीन है। दूरबीन आपकी आँख से कितना अधिक प्रकाश एकत्र कर सकती है?",
        options: ["1000 गुना अधिक", "50 गुना अधिक", "5000 गुना अधिक", "500 गुना अधिक", "10000 गुना अधिक", "20000 गुना अधिक", "2000 गुना अधिक", "100 गुना अधिक", "10 गुना अधिक", "लागू नहीं"],
        cot: "A: आइए चरणबद्ध तरीके से सोचें। प्रकाश की मात्रा व्यास $D$ वाले लेंस के लिए छिद्र क्षेत्रफल $A = \\pi D^2/4$ के समानुपाती होती है, इसलिए 5mm व्यास वाली आँख और 50cm व्यास वाले दूरबीन के बीच प्रकाश की सापेक्ष मात्रा $(50 cm)^2/(5mm)^2 = 10000$ है। उत्तर है (E)।"
      }
    }
  },
  {
    question_id: 5,
    category: "health",
    src: "anatomy",
    answer: "J",
    answer_index: 9,
    variants: {
      EN: {
        question: "Which of the following is the body cavity that contains the pituitary gland?",
        options: ["Ventral", "Dorsal", "Buccal", "Thoracic", "Pericardial", "Abdominal", "Spinal", "Pelvic", "Pleural", "Cranial"],
        cot: "A: Let's think step by step. We refer to Wikipedia articles on anatomy for help. The pituitary gland is the master endocrine gland attached to the base of the brain, and it is contained in the Cranial cavity. The answer is (J)."
      },
      ZH: {
        question: "以下哪个是包含垂体的体腔？",
        options: ["腹腔（前）", "背腔", "颊腔", "胸腔", "心包腔", "腹腔", "脊髓腔", "盆腔", "胸膜腔", "颅腔"],
        cot: "A：让我们逐步思考。我们参考维基百科关于解剖学的文章。垂体是附着在大脑底部的主要内分泌腺，它位于颅腔中。答案是 (J)。"
      },
      FR: {
        question: "Laquelle des cavités corporelles suivantes contient l'hypophyse ?",
        options: ["Ventrale", "Dorsale", "Buccale", "Thoracique", "Péricardique", "Abdominale", "Spinale", "Pelvienne", "Pleurale", "Crânienne"],
        cot: "A : Réfléchissons étape par étape. Nous nous référons aux articles de Wikipédia sur l'anatomie. L'hypophyse est la glande endocrine maîtresse attachée à la base du cerveau, et elle est contenue dans la cavité crânienne. La réponse est (J)."
      },
      AF: {
        question: "Watter van die volgende is die liggaamsholte wat die pituitêre klier bevat?",
        options: ["Ventrale", "Dorsale", "Bukkale", "Torakale", "Perikardiale", "Abdominale", "Spinale", "Pelviese", "Pleurale", "Kraniale"],
        cot: "A: Kom ons dink stap vir stap. Ons verwys na Wikipedia-artikels oor anatomie vir hulp. Die pituitêre klier is die belangrikste endokriene klier wat aan die basis van die brein geheg is, en dit is in die Kraniale holte bevat. Die antwoord is (J)."
      },
      JA: {
        question: "下垂体を含む体腔は次のうちどれですか？",
        options: ["腹側腔", "背側腔", "頬腔", "胸腔", "心膜腔", "腹腔", "脊髄腔", "骨盤腔", "胸膜腔", "頭蓋腔"],
        cot: "A：段階的に考えてみましょう。解剖学に関するウィキペディアの記事を参照します。下垂体は脳の基部に付着する主要な内分泌腺であり、頭蓋腔に含まれています。答えは (J)。"
      },
      AR: {
        question: "أي من التالي هو تجويف الجسم الذي يحتوي على الغدة النخامية؟",
        options: ["البطني", "الظهري", "الشدقي", "الصدري", "التأموري", "البطني", "الشوكي", "الحوضي", "الجنبي", "القحفي"],
        cot: "A: دعونا نفكر خطوة بخطوة. نستعين بمقالات ويكيبيديا حول التشريح. الغدة النخامية هي الغدة الصماء الرئيسية المتصلة بقاعدة الدماغ، وهي موجودة في التجويف القحفي. الإجابة هي (J)."
      },
      HI: {
        question: "निम्नलिखित में से कौन सी शरीर गुहा है जिसमें पिट्यूटरी ग्रंथि होती है?",
        options: ["उदर (अग्र)", "पृष्ठीय", "मुख", "वक्षीय", "हृदयावरणी", "उदरीय", "मेरुदंडीय", "श्रोणि", "फुफ्फुसावरणी", "कपालीय"],
        cot: "A: आइए चरणबद्ध तरीके से सोचें। हम शरीर रचना विज्ञान पर विकिपीडिया लेखों का संदर्भ लेते हैं। पिट्यूटरी ग्रंथि मस्तिष्क के आधार से जुड़ी मुख्य अंतःस्रावी ग्रंथि है, और यह कपालीय गुहा में स्थित है। उत्तर है (J)।"
      }
    }
  }
];

const LANGS = ["EN", "ZH", "FR", "JA", "AR", "HI", "AF"];
const langNames = { EN: "English", ZH: "Chinese", FR: "French", JA: "Japanese", AR: "Arabic", HI: "Hindi", AF: "Afrikaans" };
const langFlags = { EN: "🇬🇧", ZH: "🇨🇳", FR: "🇫🇷", JA: "🇯🇵", AR: "🇸🇦", HI: "🇮🇳", AF: "🇿🇦" };
const catColors = { math: "#6C5CE7", physics: "#00B894", health: "#E17055" };
const catIcons = { math: "∑", physics: "⚛", health: "🧬" };

export default function MMLUProXViewer() {
  const [selectedQ, setSelectedQ] = useState(0);
  const [selectedLangs, setSelectedLangs] = useState(["EN", "ZH", "JA"]);
  const [showCoT, setShowCoT] = useState(false);
  const [hoveredLang, setHoveredLang] = useState(null);

  const q = sampleData[selectedQ];
  const correctIdx = q.answer_index;

  const toggleLang = (lang) => {
    if (selectedLangs.includes(lang)) {
      if (selectedLangs.length > 1) setSelectedLangs(selectedLangs.filter(l => l !== lang));
    } else {
      setSelectedLangs([...selectedLangs, lang]);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0F",
      color: "#E8E6E3",
      fontFamily: "'JetBrains Mono', 'SF Mono', 'Fira Code', monospace",
      padding: "24px",
      overflowX: "hidden"
    }}>
      {/* Header */}
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 4 }}>
          <span style={{ fontSize: 11, letterSpacing: 4, color: "#6C5CE7", fontWeight: 700 }}>DATASET PREVIEW</span>
          <span style={{ fontSize: 11, color: "#444" }}>li-lab/MMLU-ProX on HuggingFace</span>
        </div>
        <h1 style={{
          fontSize: 32, fontWeight: 800, margin: "0 0 6px 0",
          background: "linear-gradient(135deg, #6C5CE7, #00B894, #E17055)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          letterSpacing: -1
        }}>
          MMLU-ProX
        </h1>
        <p style={{ fontSize: 13, color: "#777", margin: "0 0 24px 0", maxWidth: 700, lineHeight: 1.6 }}>
          11,829 identical questions × 29 languages × 10 answer options.
          Below: 3 sample questions shown side-by-side across languages — the exact parallel structure your cross-lingual reasoning invariance project will exploit.
        </p>

        {/* Stats bar */}
        <div style={{ display: "flex", gap: 24, marginBottom: 28, flexWrap: "wrap" }}>
          {[
            { label: "Questions/lang", value: "11,829", sub: "(658 lite)" },
            { label: "Languages", value: "29", sub: "5 families" },
            { label: "Subjects", value: "57", sub: "14 domains" },
            { label: "Options/Q", value: "10", sub: "vs 4 in MMLU" },
            { label: "License", value: "MIT", sub: "open" }
          ].map((s, i) => (
            <div key={i} style={{
              background: "#111118", border: "1px solid #1E1E2A", borderRadius: 8, padding: "12px 18px",
              minWidth: 110
            }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#E8E6E3" }}>{s.value}</div>
              <div style={{ fontSize: 10, color: "#666", letterSpacing: 1, marginTop: 2 }}>{s.label}</div>
              <div style={{ fontSize: 10, color: "#444" }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Question selector */}
        <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
          {sampleData.map((sq, i) => (
            <button key={i} onClick={() => setSelectedQ(i)} style={{
              background: selectedQ === i ? catColors[sq.category] + "22" : "#111118",
              border: `1.5px solid ${selectedQ === i ? catColors[sq.category] : "#1E1E2A"}`,
              borderRadius: 8, padding: "10px 16px", cursor: "pointer",
              color: selectedQ === i ? catColors[sq.category] : "#888",
              fontFamily: "inherit", fontSize: 12, fontWeight: selectedQ === i ? 700 : 400,
              transition: "all 0.2s"
            }}>
              <span style={{ fontSize: 16, marginRight: 6 }}>{catIcons[sq.category]}</span>
              Q{sq.question_id} · {sq.src.replace("cot_lib-", "")}
            </button>
          ))}
        </div>

        {/* Language selector */}
        <div style={{ display: "flex", gap: 8, marginBottom: 8, flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontSize: 10, color: "#555", letterSpacing: 2, marginRight: 8 }}>LANGUAGES</span>
          {LANGS.map(lang => (
            <button key={lang} onClick={() => toggleLang(lang)}
              onMouseEnter={() => setHoveredLang(lang)}
              onMouseLeave={() => setHoveredLang(null)}
              style={{
                background: selectedLangs.includes(lang) ? "#1A1A2E" : "transparent",
                border: `1px solid ${selectedLangs.includes(lang) ? "#6C5CE7" : "#222"}`,
                borderRadius: 6, padding: "6px 12px", cursor: "pointer",
                color: selectedLangs.includes(lang) ? "#E8E6E3" : "#555",
                fontFamily: "inherit", fontSize: 12,
                transition: "all 0.15s",
                transform: hoveredLang === lang ? "translateY(-1px)" : "none"
              }}>
              {langFlags[lang]} {lang}
            </button>
          ))}
        </div>

        {/* Toggle CoT */}
        <div style={{ display: "flex", gap: 12, marginBottom: 24, alignItems: "center" }}>
          <button onClick={() => setShowCoT(!showCoT)} style={{
            background: showCoT ? "#6C5CE722" : "transparent",
            border: `1px solid ${showCoT ? "#6C5CE7" : "#222"}`,
            borderRadius: 6, padding: "6px 14px", cursor: "pointer",
            color: showCoT ? "#6C5CE7" : "#555",
            fontFamily: "inherit", fontSize: 11, fontWeight: 600
          }}>
            {showCoT ? "▾" : "▸"} Show CoT Reasoning Traces
          </button>
          <span style={{ fontSize: 10, color: "#444" }}>
            These are the traces your Dreason metric will compare across languages
          </span>
        </div>

        {/* Question display area */}
        <div style={{
          background: "#0E0E14",
          border: "1px solid #1A1A24",
          borderRadius: 12,
          overflow: "hidden"
        }}>
          {/* Header bar */}
          <div style={{
            background: catColors[q.category] + "15",
            borderBottom: `1px solid ${catColors[q.category]}33`,
            padding: "12px 20px",
            display: "flex", justifyContent: "space-between", alignItems: "center"
          }}>
            <div>
              <span style={{ color: catColors[q.category], fontSize: 12, fontWeight: 700 }}>
                question_id: {q.question_id}
              </span>
              <span style={{ color: "#555", fontSize: 12, margin: "0 8px" }}>|</span>
              <span style={{ color: "#888", fontSize: 12 }}>category: {q.category}</span>
              <span style={{ color: "#555", fontSize: 12, margin: "0 8px" }}>|</span>
              <span style={{ color: "#888", fontSize: 12 }}>src: {q.src}</span>
            </div>
            <div style={{
              background: catColors[q.category] + "33",
              border: `1px solid ${catColors[q.category]}66`,
              borderRadius: 4, padding: "2px 10px",
              fontSize: 12, fontWeight: 700, color: catColors[q.category]
            }}>
              answer: {q.answer}
            </div>
          </div>

          {/* Parallel columns */}
          <div style={{
            display: "grid",
            gridTemplateColumns: `repeat(${selectedLangs.length}, 1fr)`,
            gap: 0
          }}>
            {selectedLangs.map((lang, idx) => {
              const v = q.variants[lang];
              return (
                <div key={lang} style={{
                  borderRight: idx < selectedLangs.length - 1 ? "1px solid #1A1A24" : "none",
                  padding: 0
                }}>
                  {/* Language header */}
                  <div style={{
                    padding: "10px 16px",
                    background: "#111118",
                    borderBottom: "1px solid #1A1A24",
                    display: "flex", alignItems: "center", gap: 8
                  }}>
                    <span style={{ fontSize: 18 }}>{langFlags[lang]}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700 }}>{lang}</div>
                      <div style={{ fontSize: 10, color: "#555" }}>{langNames[lang]}</div>
                    </div>
                  </div>

                  {/* Question text */}
                  <div style={{
                    padding: "14px 16px",
                    borderBottom: "1px solid #1A1A24",
                    fontSize: 12, lineHeight: 1.7, color: "#CCC",
                    direction: lang === "AR" ? "rtl" : "ltr"
                  }}>
                    <div style={{ fontSize: 9, color: "#555", letterSpacing: 2, marginBottom: 6 }}>QUESTION</div>
                    {v.question}
                  </div>

                  {/* Options */}
                  <div style={{
                    padding: "10px 16px",
                    borderBottom: "1px solid #1A1A24",
                    direction: lang === "AR" ? "rtl" : "ltr"
                  }}>
                    <div style={{ fontSize: 9, color: "#555", letterSpacing: 2, marginBottom: 6 }}>OPTIONS (10)</div>
                    {v.options.map((opt, oi) => (
                      <div key={oi} style={{
                        display: "flex", alignItems: "baseline", gap: 8,
                        padding: "3px 0",
                        fontSize: 11,
                        color: oi === correctIdx ? "#00B894" : "#888"
                      }}>
                        <span style={{
                          fontWeight: 700, minWidth: 16,
                          color: oi === correctIdx ? "#00B894" : "#444"
                        }}>
                          {String.fromCharCode(65 + oi)}.
                        </span>
                        <span>{opt}</span>
                        {oi === correctIdx && (
                          <span style={{ fontSize: 9, color: "#00B894", fontWeight: 700 }}>✓</span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* CoT trace */}
                  {showCoT && (
                    <div style={{
                      padding: "14px 16px",
                      background: "#0C0C10",
                      direction: lang === "AR" ? "rtl" : "ltr"
                    }}>
                      <div style={{ fontSize: 9, color: "#6C5CE7", letterSpacing: 2, marginBottom: 6, fontWeight: 700 }}>
                        COT REASONING TRACE (r<sub>i,k</sub>)
                      </div>
                      <div style={{
                        fontSize: 11, lineHeight: 1.8, color: "#888",
                        borderLeft: lang === "AR" ? "none" : "2px solid #6C5CE733",
                        borderRight: lang === "AR" ? "2px solid #6C5CE733" : "none",
                        paddingLeft: lang === "AR" ? 0 : 12,
                        paddingRight: lang === "AR" ? 12 : 0,
                      }}>
                        {v.cot}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer annotation */}
        <div style={{
          marginTop: 20, padding: "16px 20px",
          background: "#111118", border: "1px solid #1E1E2A", borderRadius: 8,
          display: "flex", gap: 16, alignItems: "flex-start"
        }}>
          <span style={{ fontSize: 20 }}>🔬</span>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#6C5CE7", marginBottom: 4 }}>
              What your project will do with this data
            </div>
            <div style={{ fontSize: 11, color: "#777", lineHeight: 1.7 }}>
              For each question_id, you'll prompt an LLM in each language with CoT, collect the reasoning traces (r<sub>i,k</sub>),
              then compute D<sub>sem</sub>, D<sub>str</sub>, D<sub>ord</sub>, P<sub>len</sub> across all language pairs.
              Toggle "Show CoT Reasoning Traces" above to see the traces you'll be comparing — notice how they convey
              equivalent reasoning in structurally different ways across languages.
            </div>
          </div>
        </div>

        {/* Schema visualization */}
        <div style={{
          marginTop: 16, padding: "16px 20px",
          background: "#111118", border: "1px solid #1E1E2A", borderRadius: 8
        }}>
          <div style={{ fontSize: 9, color: "#555", letterSpacing: 2, marginBottom: 10 }}>DATASET SCHEMA (per language subset)</div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {["question_id: int64", "question: string", "option_0..option_9: string", "answer: string {A..J}", "answer_index: int64", "cot_content: string", "category: string (14 domains)", "src: string"].map((field, i) => (
              <span key={i} style={{
                background: "#0A0A0F", border: "1px solid #1E1E2A",
                borderRadius: 4, padding: "4px 10px",
                fontSize: 10, color: "#888", fontFamily: "inherit"
              }}>
                {field}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
