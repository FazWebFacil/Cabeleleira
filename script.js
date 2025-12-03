document.addEventListener('DOMContentLoaded', () => {
    // 1. Funcionalidade do Menu Hamburger (Responsividade)
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Fechar o menu ao clicar em um link (no modo mobile)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    // 2. Funcionalidade do Formulário de Agendamento
    const scheduleForm = document.getElementById('schedule-form');

    scheduleForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o envio padrão

        // Validação básica
        const nome = document.getElementById('nome').value.trim();
        const telefone = document.getElementById('telefone').value.trim();
        const servico = document.getElementById('servico').value;

        if (nome === "" || telefone === "" || servico === "") {
            alert("Por favor, preencha todos os campos obrigatórios (Nome, Telefone e Serviço).");
            return;
        }

        // Simulação de envio
        const formData = {
            nome: nome,
            telefone: telefone,
            servico: servico,
            mensagem: document.getElementById('mensagem').value.trim()
        };

        console.log("Dados do Agendamento:", formData);

        // Alerta de sucesso e limpeza do formulário
        alert(`Obrigada, ${nome}! Seu pedido de agendamento para ${servico} foi enviado. Entraremos em contato em breve.`);
        scheduleForm.reset();

        // NOTA: Para um agendamento real, você precisaria integrar um backend
        // (como PHP, Node.js, ou um serviço de agendamento) aqui.
    });
});