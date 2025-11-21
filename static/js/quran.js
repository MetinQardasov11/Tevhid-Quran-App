document.addEventListener("DOMContentLoaded", function () {
    const languageSelect = document.getElementById("language-select");
    const suraSelect = document.getElementById("sura-select");
    const ayaSelect = document.getElementById("aya-select");
    const ayaDetails = document.getElementById("aya-details");

    let data = [];

    function loadQuran(lang) {
        fetch(`/static/json/${lang}.json`)
            .then(response => response.json())
            .then(json => {
                data = json;

                suraSelect.innerHTML = '<option value="">Surə seçin</option>';
                ayaSelect.innerHTML = '<option value="">Ayə seçin</option>';
                ayaDetails.innerHTML = '';
                const suralar = [];
                data.forEach(item => {
                    if (item.result && item.result.length > 0) {
                        const suraNo = item.result[0].suraNo;
                        const suraName = item.result[0].suraName;

                        if (!suralar.some(s => s.suraNo === suraNo)) {
                            suralar.push({ suraNo, suraName });
                        }
                    }
                });

                suralar.forEach(sura => {
                    const option = document.createElement("option");
                    option.value = sura.suraNo;
                    option.textContent = sura.suraName;
                    suraSelect.appendChild(option);
                });
            })
            .catch(error => console.error("JSON yükləmə xətası:", error));
    }

    loadQuran(languageSelect.value);
    languageSelect.addEventListener("change", function () {
        loadQuran(this.value);
    });

    suraSelect.addEventListener("change", function () {
        const selectedSuraNo = this.value;
        ayaSelect.innerHTML = '<option value="">Ayə seçin</option>';
        ayaDetails.innerHTML = "";

        if (!selectedSuraNo) return;

        const sura = data.find(item => item.result[0].suraNo === selectedSuraNo);
        if (sura) {
            sura.result.forEach(aya => {
                const option = document.createElement("option");
                option.value = aya.aya;
                option.text = aya.aya;
                option.dataset.arabic = aya.arabic_text;
                option.dataset.translation = aya.translation;
                ayaSelect.appendChild(option);
            });
        }
    });

    ayaSelect.addEventListener("change", function () {
        const opt = this.selectedOptions[0];
        if (!opt) return;

        const arabic = opt.dataset.arabic;
        const translation = opt.dataset.translation;

        ayaDetails.innerHTML = `
            <p class="text-3xl font-bold text-right text-green-700"
               style="font-family: 'Poppins Regular', serif;">
               ${arabic}
            </p>

            <p class="text-xl mt-4 text-gray-700">
               ${translation}
            </p>
        `;
    });
});