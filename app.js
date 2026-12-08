async function publishLiveNow(){
  saveAllEdits();
  const msgEl = document.getElementById("livePubMsg");
  msgEl.style.color="#0f766e";
  msgEl.textContent="എല്ലാവർക്കും ലൈവ് ആയി അപ്‌ഡേറ്റ് ചെയ്യുന്നു...";
  try{
    const syncObj = {
      notices: stateData.notices || [],
      principal: stateData.principal,
      faculty: stateData.faculty,
      union: stateData.union || []
    };
    const encoded = encodeURIComponent(JSON.stringify(syncObj));
    await fetch(URL + "?save=" + encoded + "&t=" + Date.now(), { mode: "no-cors" });
    msgEl.style.color="#15803d";
    msgEl.textContent="✅ ഒറ്റയടിക്ക് ലൈവ് ആയി! എല്ലാ ഫോണുകളിലും ഉടൻ അപ്‌ഡേറ്റ് ആകും.";
  }catch(e){
    msgEl.style.color="#dc2626";
    msgEl.textContent="❌ അയക്കാൻ കഴിഞ്ഞില്ല. നെറ്റ്‌വർക്ക് പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക.";
  }
}
