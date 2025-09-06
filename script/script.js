document.getElementById("form_contato").addEventListener('submit', function(event){
    event.preventDefault();

    const formData = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        telefone: document.getElementById("telefone").value,
        service: document.getElementById("service").value,
        mensagem: document.getElementById("mensagem").value
    }

    const serviceID = "service_63yaipl"
    const templateID = "template_nodamny"
    
    emailjs .send(serviceID, templateID, formData)
    .then(() => {
        alert("Enviado com Sucesso!!!")
    })
    .catch((error) => {
        console.error("Erro no Envio.", error)
    })
    .finally(() => {
        btn_enviar.textContent = "Enviar"
    });
})