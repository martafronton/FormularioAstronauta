document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formAstronautas")
    const nombre = document.getElementById("nombre")
    const correo = document.getElementById("correo")
    const password = document.getElementById("password")
    const edad = document.getElementById("edad")
    const planeta = document.getElementById("planeta")
    const fecha = document.getElementById("fecha")
    const condicion = document.getElementById("condicion")
    const comentarios = document.getElementById("comentarios")
    const expediente = document.getElementById("expediente")
    const especialidad = document.querySelectorAll('input[name="especialidad"]')
    const acepto = document.getElementById("acepto")
  
    const hoy = new Date().toISOString().split("T")[0]
  
  
    function validarNombre() {
      const valor = nombre.value.trim()
      if (valor === "") {
        nombre.setCustomValidity("Campo obligatorio")
      } else if (!/^[A-Za-zÁÉÍÓÚáéíóú\s]{3,}$/.test(valor)) {
        nombre.setCustomValidity("El nombre debe tener al menos 3 letras.")
      }  else {
        nombre.setCustomValidity("")
      }
    }
  
    function validarCorreo() {
      const valor = correo.value.trim()
      if (valor === "") {
        correo.setCustomValidity("Campo obligatorio")
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
        correo.setCustomValidity("Formato inválido")
      } else {
        correo.setCustomValidity("")
      }
  
    }
  
    function validarPassword() {
        const patron = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%?&*#\-+])[A-Za-z\d@$!%?&*#\-+]{8,}$/;
        const valor = password.value.trim()
        
        if (valor === "") {
          password.setCustomValidity("Campo obligatorio")
        } else if (!patron.test(valor)) {
          password.setCustomValidity("Debe tener 8 caracteres, una mayúscula, un número y un símbolo")
        } else {
            password.setCustomValidity("")
          }
      }
  
    function validarEdad() {
      const valor = Number(edad.value)
      if (!valor) {
        edad.setCustomValidity("Campo obligatorio.")
      } else if (valor < 25 || valor > 50) {
        edad.setCustomValidity("La edad debe estar entre 25 y 50 años.")
      } else {
        edad.setCustomValidity("")
      }
    }
  
    function validarPlaneta() {
      if (planeta.value === "") {
        planeta.setCustomValidity("Selecciona un planeta")
      } else {
        planeta.setCustomValidity("")
      }
    }
  
    function validarFecha() {
      if (fecha.value === "") {
        fecha.setCustomValidity("Selecciona una fecha")
      } else if (fecha.value < hoy) {
        fecha.setCustomValidity("La fecha no puede ser anterior a hoy")
      } else {
        fecha.setCustomValidity("")
      }
    }
  

const valorCondicion = document.getElementById("valorCondicion");

function validarCondicion() {
  const valor = Number(condicion.value)
  valorCondicion.textContent = valor

  if (!valor) {
    condicion.setCustomValidity("Campo obligatorio.")
  } else if (valor < 7 || valor > 10) {
    condicion.setCustomValidity("Debe ser entre 7 y 10")
  } else {
    condicion.setCustomValidity("")
  }
}



  
    function validarComentarios() {
      const valor = comentarios.value.trim()
      if (valor !== "" && valor.length < 10) {
        comentarios.setCustomValidity("Mínimo 10 caracteres")
      } else {
        comentarios.setCustomValidity("")
      }
    }
  
    function validarExpediente() {
      if (!expediente.files.length) {
        expediente.setCustomValidity("Sube tu expediente en PDF")
      } else if (!/\.pdf$/i.test(expediente.files[0].name)) {
        expediente.setCustomValidity("Debe ser un archivo PDF.")
      } else {
        expediente.setCustomValidity("")
      }
    }
  
    function validarEspecialidad() {
        let algunoSeleccionado = false
        
        for (let i = 0; i < especialidad.length; i++) {
          if (especialidad[i].checked) {
            algunoSeleccionado = true
            break;
          }
        }
      
        for (let i = 0; i < especialidad.length; i++) {
          if (algunoSeleccionado) {
            especialidad[i].setCustomValidity("")
          } else {
            especialidad[i].setCustomValidity("Selecciona tu especialidad")
          }
        }
      }
      
      
      
      function validarAcepto() {
        if (!acepto.checked) {
          acepto.setCustomValidity("Debes aceptar los riesgos de la misión")
        } else {
          acepto.setCustomValidity("");
        }
      }
      


nombre.addEventListener("input", () => { 
    validarNombre();      
    nombre.reportValidity() 
  })

  correo.addEventListener("input", () => { 
    validarCorreo(); 
    correo.reportValidity(); 
  })

  password.addEventListener("input", () => { 
    validarPassword(); 
    password.reportValidity(); 
  })

  edad.addEventListener("input", () => { 
    validarEdad(); 
    edad.reportValidity(); 
  })

  planeta.addEventListener("change", () => { 
    validarPlaneta(); 
    planeta.reportValidity(); 
  })

  fecha.addEventListener("input", () => { 
    validarFecha(); 
    fecha.reportValidity();
  })

  condicion.addEventListener("input", () => { 
    validarCondicion()
    condicion.reportValidity()
  })
  
  comentarios.addEventListener("input", () => { 
    validarComentarios()
    comentarios.reportValidity()
  })

  expediente.addEventListener("change", () => { 
    validarExpediente()
    expediente.reportValidity()
  })

  for (let i = 0; i < especialidad.length; i++) {
    especialidad[i].addEventListener("change", () => { 
      validarEspecialidad()
      especialidad[i].reportValidity()
    });
  }
  
  acepto.addEventListener("change", () => { 
    validarAcepto()
    acepto.reportValidity()
  })
  
    
  
    form.addEventListener("submit", (e) => {
        e.preventDefault();
      
        validarNombre();
        validarCorreo();
        validarPassword();
        validarEdad();
        validarPlaneta();
        validarFecha();
        validarCondicion();
        validarComentarios();
        validarExpediente();
        validarEspecialidad();
        validarAcepto();
      
        if (form.reportValidity()) {
          alert("Todo ha sido correcto");
          form.reset();
        }
      });
      
  });