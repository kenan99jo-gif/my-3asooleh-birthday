// عدّل الرسالة فقط داخل MESSAGE. اترك علامات الاقتباس كما هي.
const MESSAGE = `احم احم ياا زووجتي و مهييمتيي و احلىى حد بهالكوون كلله كل عاام و انتي بالفف خيير ياارب و يجعلل يووم ميلاادكك كللهه سعاادة وفرححة يقلبي و كلل عاام و انا و انتي احب اثنيين لبعض و و نكون اقرب و اقرب كل مرة لبعض باضعااف مضاعفة ان شاء الله و يوووهه خليني اذكرك باحلى الاشياء يلي صاارت من يووم م تعرفنا لهسا بداايتاا كنا نحطط تطقيماات هبلة من التحديات و بمرة حطينا تطقيمة و الحمدلله حطيناها لانها صاارت ذكرىى بتجنن والله و احلى الذكرياات هي ذكرياتنا مع بعض و يووه كماان بذكر المرة يلي سئلتك فيها اذا تقدمتلك بتقبليني و من هالكلام و بعد فترة تقدمتلك و انتي وافقتي تنتظريني حتىى اجي رسمي و اتزوجك من اهلك يوووه متحمسس لليوم يلي نحقق فييه هالشيي والله و كماان مرت الاياام و كتبنا لرسائل لبعض و اخيرا اعترفتتلكك بالحب✨😂 مع انه كان اعترااف بسيط و ردة فعلكك " انا نفس الشي بالضبط " بس يوووهه والله هذاك اليووم و اللحظة ما تنتسيي ابدا ذاكر كل تفاصيله والله 😂❣️ و بعدهاا يووم البوسة الثم ✨😂😂 و الستيكراات كانت تكوور حلوو والله بعلاقتنا و كانت شي خلانا نوصل لهاليوم و زادت حبنا كثيير والله و رحلتنا بلوودو و تفاصيلها و لما خبرت اختي عنك و اخيرا لما سكرنا و الفضول و عنادك قادنا الىى انه ناكل بعض✨😂 يوووه والله استمتعتت كثييير و ان شااء الله يا زووحتي من هون للسنة الجاي منكوون استمتعناا اكثر من هيك و سويينا كثيير اشيااء حلووة مع بعض اكثر و اكثر من هيك متأكدد و انا وااثق طول م انا معك حضلل مستمتعع و فرحاان و مرتااح و قلبيي ملك الكك و بحببكك و مهييم فييكي والله و مستحيل يتغير شعوره الك للازل الازليي مش بس الابد الابدي🙃❣️`;

// لا تحتاج إلى تعديل أي شيء أسفل هذا السطر.
const intro = document.getElementById("intro");
const letterWrap = document.getElementById("letterWrap");
const messageBox = document.getElementById("message");
const signature = document.getElementById("signature");
const openButton = document.getElementById("openLetter");
const replayButton = document.getElementById("replayLetter");

let typingTimer;

function showLetter() {
  intro.classList.add("hidden");
  letterWrap.classList.remove("hidden");
  typeMessage();
}

function typeMessage() {
  clearInterval(typingTimer);
  messageBox.textContent = "";
  signature.classList.add("hidden");

  let index = 0;
  // سرعة ظهور الأحرف؛ زِد الرقم لتصبح الكتابة أبطأ.
  const speed = 38;

  typingTimer = setInterval(() => {
    messageBox.textContent += MESSAGE.charAt(index);
    index++;
    if (index >= MESSAGE.length) {
      clearInterval(typingTimer);
      signature.classList.remove("hidden");
    }
  }, speed);
}

openButton.addEventListener("click", showLetter);
replayButton.addEventListener("click", typeMessage);
