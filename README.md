# 포켓몬 친구 연구소

v0.33: eight opposite pairs (16 states) illustrated with accessible SVG scenes in both question and all choices. Also illustrates phrase-to-picture adjective choices, singular/plural nouns and location sentences. English wording, IDs, answer logic, captions, replay audio, sound fixes and records preserved. Phonics/alphabet/grammar-only options and read-word questions retain text-only targets to preserve their learning goals. SVGs are bundled offline.

v0.51: storybook scenes (`scenes.js`, `scenes.css`) replace every emoji picture in questions, choices, hints and the answer dialog. Habitat and vehicle lessons use a neutral backdrop so the scene does not reveal the answer. Counting lessons 1 and 2 no longer ask about zero objects.

v0.52: all speech removed (device text-to-speech, OpenAI voice link, listen buttons, voice settings). Tapping an English choice still shows its Korean meaning as text.

v0.53: recorded English narration (`voice.js`, `voice.css`, `voice/`). The speaker button reads the question; tapping a choice reads it. Clips were made with Kokoro-82M v1.0 (Apache-2.0), voice af_heart, speed 0.61 to 0.65 with a normal-speed first token, one file per sentence named by the FNV-1a hash of its text, and are cached on first use. Changing any English wording needs a new clip.

v0.54: position lessons redrawn as storybook scenes; the articles a/an are read "uh"/"un" through their own clips. When a clip is replaced under the same name, bump VOICE in `sw.js`.

v0.55: the speaker button also reads math questions, stories and equations in Korean. These clips were made with Supertonic 3 (model weights: Open RAIL-M), preset male voice sid 5, speed 0.85, and are named by the hash of the on-screen text.

v0.56: each new question is read automatically (setting: `autoVoice`, on by default); the speaker button repeats it.

v0.57: English narration re-recorded 10% faster (speed 0.671 for words, 0.715 for sentences, playback rate 1.025). A final v is softened so that "have" no longer sounds like "has".

v0.58: after an English question the Korean meaning is read too (setting: `meaningVoice`; Supertonic 3 clips). The big/small phrase lesson shows both sizes with the target circled. "opposite" and "can" questions have more natural Korean.

v0.59: numbered choices always run 1번, 2번, 3번 from the left (length, height, water). Left/right lessons show the left choice first, and number, group and graph comparisons list choices in the same order as the picture. Subtraction lessons have a drag board (now `drag-board.js`, `drag-board.css`): pictures are dragged into an empty space and the rest are counted by tapping.

v0.60: addition lessons use the same drag board: the starting group is in a yellow frame and the new pictures are dragged into it. The answer choices have a heading so they are not mistaken for the question picture.

v0.61: the grouping lessons (m25, m26) for ages 6 and 7 ask "사과는 모두 몇 개일까요?" with apples on plates that can be tapped and counted; the empty "낱개 0개" basket and the words 묶음/낱개 are gone there. The hint counts on plate by plate. Grade 1 keeps the textbook wording.

v0.62: today's adventure (`quest.js`, `quest.css`). One English and one math round a day earn a calendar stamp and one wish star; missed days cost nothing. Good deeds are approved by an adult (multiplication gate) for one wish star each, and wish stars are spent on a family wish. They are saved as `store.quest` and never change the evolution stars. Inspired by a parent's reward system, without wagers, sibling ranking or score conditions.

v0.63: ears-first English (`listen.js`, `listen.css`). Eight themes, 80 words and short sentences, five per round: hear it with the Korean meaning, then in English only, then say it. A word understood without its meaning skips the first step next time; a miss brings the meaning back. Recordings use MediaRecorder, stay in memory and are never saved, sent or scored. Saved as `store.listen`; a round counts as the English half of the day.

One-word English clips were re-recorded in v0.63 at Kokoro's natural speed (1.0, text ending in a period). Slowing the model to 0.671 split first sounds ("b-bear") and added noise at the end. A clip is accepted when Whisper small.en and Parakeet TDT 0.6b both hear the right word; words that fail alone (such as "cup") are cut from a sentence. In the listening rounds a single word is said twice instead of slowly.
