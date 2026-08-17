document.addEventListener('DOMContentLoaded', () => {

    // --- ACESSIBILIDADE: CONTROLE DE FONTE ---
    let currentFontSize = 16;
    const rootHtml = document.documentElement;

    document.getElementById('btn-font-increase').addEventListener('click', () => {
        if (currentFontSize < 24) {
            currentFontSize += 2;
            rootHtml.style.fontSize = `${currentFontSize}px`;
        }
    });

    document.getElementById('btn-font-decrease').addEventListener('click', () => {
        if (currentFontSize > 12) {
            currentFontSize -= 2;
            rootHtml.style.fontSize = `${currentFontSize}px`;
        }
    });

    // --- ACESSIBILIDADE: ALTO CONTRASTE ---
    document.getElementById('btn-contrast').addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
    });

    // --- COMPONENTE: CARROSSEL DE MÁQUINAS ---
    const frota = [
        {
            icon: 'fa-solid fa-tractor',
            titulo: 'Tratores Séries 8R e 9R',
            descricao: 'Força bruta de até 640 cv combinada com precisão milimétrica de direcionamento autônomo AutoTrac™.'
        },
        {
            icon: 'fa-solid fa-wheat-awt',
            titulo: 'Colhedoras Série X9',
            descricao: 'Capacidade de colheita de até 100 toneladas por hora com perdas mínimas de grãos em qualquer condição de terreno.'
        },
        {
            icon: 'fa-solid fa-spray-can-sparkles',
            titulo: 'Pulverizadores Hágie e 400 Series',
            descricao: 'Estabilidade de barra superior e aplicação sob medida que protege sua lavoura e otimiza o uso do defensivo.'
        }
    ];

    const track = document.getElementById('carousel-track');

    frota.forEach(itemData => {
        const item = document.createElement('div');
        item.classList.add('carousel-item');
        item.innerHTML = `
            <i class="${itemData.icon}" aria-hidden="true"></i>
            <h3>${itemData.titulo}</h3>
            <p>${itemData.descricao}</p>
        `;
        track.appendChild(item);
    });

    let index = 0;
    const items = document.querySelectorAll('.carousel-item');

    function updateCarousel() {
        track.style.transform = `translateX(-${index * 100}%)`;
    }

    document.getElementById('carousel-next').addEventListener('click', () => {
        index = (index + 1) % items.length;
        updateCarousel();
    });

    document.getElementById('carousel-prev').addEventListener('click', () => {
        index = (index - 1 + items.length) % items.length;
        updateCarousel();
    });

    // --- COMPONENTE: ACORDEÃO FAQ ---
    const faqs = [
        {
            pergunta: 'Como funciona a integração do Operations Center na minha frota antiga?',
            resposta: 'Através do JD Link™ e do receptor StarFire™, é possível conectar máquinas de gerações anteriores para transmitirem dados em tempo real à nuvem John Deere.'
        },
        {
            pergunta: 'Qual o tempo de resposta da rede de concessionários para suporte técnico?',
            resposta: 'Com o monitoramento remoto Expert Connect, os concessionários conseguem diagnosticar inconsistências de forma remota em minutos, antes que ocorra uma parada não planejada.'
        },
        {
            pergunta: 'Quais são as opções de financiamento oferecidas pelo Banco John Deere?',
            resposta: 'Oferecemos linhas de crédito via FINAME, Pronaf, Pronamp, além de consórcios e opções de leasing customizadas para o ciclo da sua safra.'
        }
    ];

    const accordionContainer = document.getElementById('faq-accordion');

    faqs.forEach((faq, i) => {
        const item = document.createElement('div');
        item.classList.add('accordion-item');

        item.innerHTML = `
            <button class="accordion-header" aria-expanded="false" aria-controls="faq-answer-${i}">
                ${faq.pergunta}
                <i class="fa-solid fa-plus"></i>
            </button>
            <div id="faq-answer-${i}" class="accordion-content">
                <p>${faq.resposta}</p>
            </div>
        `;

        accordionContainer.appendChild(item);
    });

    const headers = document.querySelectorAll('.accordion-header');

    headers.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = item.querySelector('.accordion-content');
            const icon = header.querySelector('i');
            const isActive = item.classList.contains('active');

            document.querySelectorAll('.accordion-item').forEach(el => {
                el.classList.remove('active');
                el.querySelector('.accordion-content').style.maxHeight = null;
                el.querySelector('.accordion-header i').className = 'fa-solid fa-plus';
                el.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
            });

            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + "px";
                icon.className = 'fa-solid fa-minus';
                header.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // --- SUBMISSÃO E REDIRECIONAMENTO WHATSAPP ---
    const form = document.getElementById('cta-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nome = document.getElementById('lead-nome').value.trim();
        const email = document.getElementById('lead-email').value.trim();
        const telefone = document.getElementById('lead-telefone').value.trim();

        // Formatação do envio direto para o WhatsApp
        const numeroWhatsapp = '5500000000000'; // Substituir pelo número comercial de destino
        const mensagem = `Olá! Solicitei atendimento no site John Deere.\n\n*Dados do Lead:*\n- *Nome:* ${nome}\n- *E-mail:* ${email}\n- *Telefone:* ${telefone}`;
        
        const urlWhatsapp = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensagem)}`;
        
        window.open(urlWhatsapp, '_blank');
    });
});