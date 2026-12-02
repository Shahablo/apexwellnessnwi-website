import { menopauseSymptomsArticle } from './menopause-symptoms-article.mjs';
import { callForPricing } from './clinic-facts.mjs';

export const womensHrtPage = {
  "slug": "/womens-hormone-replacement-therapy/",
  "modified": "2026-12-02",
  "navLabel": "Women's HRT",
  "title": "Women's Hormone Replacement Therapy in Merrillville | Apex Wellness",
  "description": "Explore women’s hormone replacement therapy at Apex Wellness in Merrillville, including menopause symptoms, potential benefits, options and FAQs.",
  "eyebrow": "Women's hormone care · Merrillville, Indiana",
  "h1": "Women's hormone replacement therapy. Care that starts with how you feel.",
  "intro": "Hot flashes. Restless nights. Changes in comfort and intimacy. Perimenopause and menopause can affect everyday life. You deserve a thoughtful conversation about your symptoms and the options that may help. Apex offers individualized women's midlife care in Merrillville. Hormone replacement therapy (HRT) may be one option, depending on your goals and health history.",
  "heroImage": "women",
  "cta": {
    "label": "Book online",
    "href": "/founding-patients/"
  },
  "ctaNote": "Online booking is open.",
  "sections": [
    {
      "type": "options",
      "heading": "Symptoms worth a conversation.",
      "eyebrow": "Does this sound familiar?",
      "items": [
        {
          "title": "Heat & interrupted sleep",
          "body": "Hot flashes, night sweats and repeated waking."
        },
        {
          "title": "Changes in mood & focus",
          "body": "Irritability, feeling more anxious or difficulty concentrating."
        },
        {
          "title": "Intimacy feels different",
          "body": "Vaginal dryness, discomfort during sex or changes in desire."
        },
        {
          "title": "Less energy",
          "body": "Fatigue or feeling less rested despite time in bed."
        },
        {
          "title": "Changing cycles",
          "body": "Periods becoming less predictable during the menopause transition."
        },
        {
          "title": "Weight & body changes",
          "body": "Changes that deserve a wider look at sleep, nutrition and metabolic health."
        }
      ],
      "note": "These symptoms can have several causes. They do not automatically mean you need hormones. Unexpected bleeding, especially after menopause, needs medical evaluation."
    },
    {
      "type": "options",
      "heading": "Relief with a clear purpose.",
      "eyebrow": "Potential benefits",
      "items": [
        {
          "title": "Fewer hot flashes",
          "body": "Systemic hormone therapy can reduce hot flashes and night sweats."
        },
        {
          "title": "More comfortable intimacy",
          "body": "Local vaginal estrogen and other treatments can address menopause-related dryness and painful sex."
        },
        {
          "title": "Support for bone health",
          "body": "Systemic estrogen helps limit menopause-related bone loss while used."
        }
      ],
      "note": "Sleep may improve when night sweats settle. Response varies, and benefits must be weighed against individual risks. HRT is not a weight-loss treatment or a guaranteed solution for fatigue, mood or memory concerns."
    },
    {
      "type": "steps",
      "heading": "A conversation. A plan. Follow-up.",
      "eyebrow": "Your care pathway",
      "items": [
        {
          "title": "Understand",
          "body": "Review symptoms, menstrual history, medications, goals and relevant health risks."
        },
        {
          "title": "Explore",
          "body": "Discuss hormonal and non-hormonal options. Testing depends on the clinical picture."
        },
        {
          "title": "Reassess",
          "body": "If treatment begins, review relief, side effects and whether the plan should change."
        }
      ]
    },
    {
      "type": "detail",
      "heading": "What might treatment involve?",
      "eyebrow": "Know your options",
      "body": "Depending on the evaluation, options may include estrogen patches, gels or tablets; progesterone or another form of uterine protection when needed; local vaginal treatment; or non-hormonal care. Exact Apex treatment availability is still being confirmed."
    },
    {
      "type": "detail",
      "eyebrow": "Individual risk matters",
      "heading": "Benefits and risks, reviewed together.",
      "body": "Hormone therapy can carry risks, including blood clots, stroke and certain cancers. Your history, age, treatment type and timing matter. A clinician should review unexplained bleeding, cancer history, clotting, cardiovascular and liver concerns before treatment."
    },
    {
      "type": "faq",
      "heading": "Your questions, answered.",
      "items": [
        {
          "question": "What does “bioidentical” mean?",
          "answer": "It describes hormones with the same chemical structure as those the body makes. Some FDA-approved estradiol and progesterone products are bioidentical. The term alone does not establish that a product is safer. Compounded products are not FDA-approved."
        },
        {
          "question": "Do I need a hormone blood panel?",
          "answer": "Not always. Perimenopause and menopause can often be recognized from symptoms and menstrual history. Testing may help investigate other causes or guide care when appropriate."
        },
        {
          "question": "Does everyone need HRT?",
          "answer": "No. Your preferences and medical history matter. Non-hormonal treatment or coordination with gynecology may be a better fit."
        },
        {
          "question": "Will Apex offer hormone pellets?",
          "answer": "Pellet procedures are not confirmed. Available treatments and follow-up arrangements will be explained before treatment."
        },
        {
          "question": "What will care cost?",
          "answer": `Apex is cash-pay. ${callForPricing.sentence}`
        }
      ]
    },
    {
      "type": "prelaunch",
      "heading": "Make room for feeling better.",
      "eyebrow": "8550 Broadway, Suite B · Merrillville",
      "body": "Start with information, space to ask questions and a plan built around you.",
      "cta": {
        "label": "Book online",
        "href": "/founding-patients/"
      }
    },
    {
      "type": "linkCards",
      "heading": "More about women’s midlife care.",
      "items": [
        {
          "title": "The broader picture",
          "body": "Explore perimenopause, menopause, sleep, weight and metabolic concerns.",
          "label": "Explore women’s midlife care",
          "href": "/womens-midlife-care/"
        },
        // Shown only once the article is published, so this page never links to a draft.
        ...(menopauseSymptomsArticle.status === "draft" ? [] : [{
          "title": "More than hot flashes",
          "body": "The menopause symptoms women are rarely told about, and when to bring them up.",
          "label": "Read the article",
          "href": menopauseSymptomsArticle.slug
        }])
      ]
    }
  ]
};
