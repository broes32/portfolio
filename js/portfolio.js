const lijst = document.querySelector('#projecten');
const sjabloon = document.querySelector('#kaart-sjabloon');
const ladenTekst = document.querySelector('#laden');
const leegTekst = document.querySelector('#leeg');
const foutTekst = document.querySelector('#fout');

async function toonProjecten() {
    try {
        const antwoord = await fetch('json/projecten.json');

        if (!antwoord.ok) {
            throw new Error(`HTTP-status ${antwoord.status}`);
        }

        const gegevens = await antwoord.json();
        const projecten = gegevens.projecten;

        ladenTekst.classList.add('hidden');

        if (projecten.length === 0) {
            leegTekst.classList.remove('hidden');
            return;
        }

        for (const project of projecten) {
            const kaart = sjabloon.content.cloneNode(true);

            const afbeelding = kaart.querySelector('img');
            afbeelding.src = project.afbeelding;
            afbeelding.alt = project.alt;
            afbeelding.width = project.breedte;
            afbeelding.height = project.hoogte;

            kaart.querySelector('h2').textContent = project.titel;
            kaart.querySelector('p').textContent = project.samenvatting;

            const link = kaart.querySelector('a');
            link.href = project.link;
            link.textContent = 'Meer info';

            lijst.append(kaart);
        }
    } catch (fout) {
        console.error(fout);
        ladenTekst.classList.add('hidden');
        foutTekst.classList.remove('hidden');
    }
}

toonProjecten();