(() => {
  if (sessionStorage.getItem("birthdaySiteUnlocked") !== "true") {
    window.location.replace("index.html");
    return;
  }

  const giftId = document.body.dataset.gift;
  const giftContent = {
    "gift-1": {
      title: "MEMORIES",
      message: ` كل سنه وانت طيب يا سماسيموا كل سنه واحنا مع بعض ويارب العمر كله سوا والسنه الجايه يكون الاحتفال في بيتنا واحنا سوا بجد بجد انت اللي حسيت معاه الاغنيه دي فعلا لان حبك جيه في وقته بجد جيه غير فيا حاجات كتير اوي انت مش متخيلها ومكنتش اعرف انها موجوده اصلا فيابنكتشفها سوا انا وانت      
              كل سنه وانا محلويه في عينك ويارب افضل حلوه في عينك العمر كله ❤️`
    },
    "gift-2": {
      title: "OUR LITTLE WORLD",
      message: `Really , you came into my life like a gift.
      Happy birthday to the most special person in my life , ON your special day, i just  want you to know how much you mean to me , you bring light , laughter and so much love wherever you go . May your day be filled with all the happiness you deseve , and may this year bring you endless success , peace , joy and the very important thing is Salomtk . Love you baby ❤️ 
      
      `
    },
    "gift-3": {
      title: "FOREVER US",
      message: ` هيفضل يوم مميز لان بصراحه حسيت ان ليا حد اروحله بجد حد حاسس بيا وشايفني وعايز يبسطني ويفرحني فعلا   لما خرجت مع زينب وقالتلي اي رايك في الخطوبه والاجواء لقيتني اول حاجه افتكرتها بجد اليوم ده وضحكت وقولتلها احلي حاجه هي الونس وبجد ربنا يخليك ليا واقدر اسعدك يارب وابقي قد ال expectation بتاعتك 😂❤️ `
    }
  };

  const content = giftContent[giftId];
  if (content) {
    document.title = content.title + " ❤️";
    document.getElementById("letter-text").textContent = content.message;
  }
})();
