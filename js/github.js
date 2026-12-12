const githubLijst = document.querySelector('#github-lijst');
const repoSjabloon = document.querySelector('#repo-sjabloon');
const githubLaden = document.querySelector('#github-laden');
const githubLeeg = document.querySelector('#github-leeg');
const githubFout = document.querySelector('#github-fout');

async function toonRepositories() {
    try {
        const antwoord = await fetch('https://api.github.com/users/broes32/repos?sort=updated');

        if (!antwoord.ok) {
            throw new Error(`HTTP-status ${antwoord.status}`);
        }

        const repositories = await antwoord.json();

        githubLaden.classList.add('hidden');

        if (repositories.length === 0) {
            githubLeeg.classList.remove('hidden');
            return;
        }

        for (const repo of repositories) {
            const kaart = repoSjabloon.content.cloneNode(true);

            kaart.querySelector('h3').textContent = repo.name;
            kaart.querySelector('.repo-beschrijving').textContent = repo.description ?? 'Nog geen beschrijving';

            const datum = new Date(repo.updated_at).toLocaleDateString('nl-BE');
            kaart.querySelector('.repo-datum').textContent = `Bijgewerkt op ${datum}`;

            kaart.querySelector('a').href = repo.html_url;

            githubLijst.append(kaart);
        }
    } catch (fout) {
        console.error(fout);
        githubLaden.classList.add('hidden');
        githubFout.classList.remove('hidden');
    }
}

toonRepositories();