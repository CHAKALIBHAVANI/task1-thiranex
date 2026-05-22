async function loadProjects() {
    try {
        const response = await fetch('/api/projects');
        const projects = await response.json();

        const container = document.getElementById('projectList');

        projects.forEach(project => {
            const card = document.createElement('div');
            card.className = 'card';

            card.innerHTML = `
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <p><b>Technology:</b> ${project.tech}</p>
                <a href="${project.link}" target="_blank">View Project</a>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        console.log(error);
    }
}

document.getElementById('contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };

    const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });

    const result = await response.json();

    document.getElementById('response').innerText =
        result.message;

    document.getElementById('contactForm').reset();
});

loadProjects();