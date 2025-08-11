$(document).ready(function() {	
	

	$('.autonumber').autoNumeric('init');
	

    $.fn.select2.defaults.set( "theme", "bootstrap4" );
    $("#tipodocStr").select2({
        placeholder: "Tipo de documento",
        allowClear: true,
    }); 

    function borrarMarca(element) {
        $(element).parents('.form-group').find('.is-invalid').removeClass('is-invalid');
    }

	
	//Convertir a Mayusculas
    $("input[type=text]").keyup(function () {  
        //$(this).val($(this).val().toUpperCase());
        borrarMarca(this);
    });
    
    $('.input-number').on('input', function () { 
        this.value = this.value.replace(/[^0-9]/g,'');
    });
    
    $(".upper").keyup(function () {  
        $(this).val($(this).val().toUpperCase());
        borrarMarca(this);
    });

    $(".celular").inputmask({
        mask: "999-999-999"
    });
    
    $(".telefono").inputmask({
        mask: "999-9999"
    });    
    
        
    $("select").on('change', function() {
    	borrarMarca(this);
    });
    
    $("input[type=file]").on('change', function() {
    	borrarMarca(this);
    });
    
    

    
        // [ Smart Wizard ] start
        $('#smartwizard').smartWizard({

        	  selected: 0, // Initial selected step, 0 = first step
        	  theme: 'dots', // theme for the wizard, related css need to include for other than default theme
        	  justified: true, // Nav menu justification. true/false
        	  darkMode:false, // Enable/disable Dark Mode if the theme supports. true/false
        	  autoAdjustHeight: true, // Automatically adjust content height
        	  cycleSteps: true, // Allows to cycle the navigation of steps
        	  backButtonSupport: false, // Enable the back button support
        	  enableURLhash: false, // Enable selection of the step based on url hash
        	  transitionEffect: 'fade',
              useURLhash: false,
              showStepURLhash: false,
              keyNavigation: false,
        	  /*
        	  transition: {
        	      animation: 'fade', // Effect on navigation, none/fade/slide-horizontal/slide-vertical/slide-swing
        	      speed: '700', // Transion animation speed
        	      easing:'' // Transition animation easing. Not supported without a jQuery easing plugin
        	  },
        	  */
        	  toolbarSettings: {
        	      toolbarPosition: 'both', // none, top, bottom, both
        	      toolbarButtonPosition: 'right', // left, right, center
        	      showNextButton: true, // show/hide a Next button
        	      showPreviousButton: true, // show/hide a Previous button
        	      toolbarExtraButtons: [] // Extra buttons to show on toolbar, array of jQuery input/buttons elements
        	  },
        	  anchorSettings: {
        	      anchorClickable: true, // Enable/Disable anchor navigation
        	      enableAllAnchors: false, // Activates all anchors clickable all times
        	      markDoneStep: true, // Add done state on navigation
        	      markAllPreviousStepsAsDone: true, // When a step selected by url hash, all previous steps are marked done
        	      removeDoneStepOnNavigateBack: false, // While navigate back done step after active step will be cleared
        	      enableAnchorOnDoneStep: true // Enable/Disable the done steps navigation
        	  },

        	  lang: { // Language variables for button
        	      next: 'Siguiente',
        	      previous: 'Anterior'
        	  },
        	  disabledSteps: [], // Array Steps disabled
        	  errorSteps: [], // Highlight step with errors
        	  hiddenSteps: [] // Hidden steps          
        });        
        //$('#smartwizard').smartWizard("stepState", [3], "disable");
        
    
 
    function validacion(){

        if(($('#correoStr').val().trim() != "") &&  ($('#correoStr').val().indexOf('@', 0) == -1 || $("#correoStr").val().indexOf('.', 0) == -1)) {
           
            Swal.fire({icon: 'warning',title: 'Advertencia!',text: 'Dato obligatorio : Formato de correo no valido.'});

            $('#correoStr').addClass('is-invalid');
            return false;
        }    	
        
            if($('#numeroDocDNIStr').val().trim() == "") {

            Swal.fire({icon: 'warning',title: 'Advertencia!',text: 'Dato obligatorio : Ingrese el número de DNI o CEDULA.'});
                $('#numeroDocDNIStr').addClass('is-invalid');
                $('#smartwizard').data('smartWizard')._showStep(0);
                //$('#numeroDocStr').focus();
                return false;
            }
    	    if($('#numeroDocDNIStr').val().trim().length < 8 || $('#numeroDocDNIStr').val().trim().length == 11) {
                Swal.fire({icon: 'warning',title: 'Advertencia!',text: 'Dato obligatorio : DNI debe tener 8 digitos / Carnet de Ext. debe tener 10 digitos'});
    	        $('#numeroDocDNIStr').addClass('is-invalid');
    	        return false;
    	    } 
            if($('#nombresStr').val().trim() == "") {
                Swal.fire({icon: 'warning',title: 'Advertencia!',text: 'Dato obligatorio : Ingrese Nombres.'});
                $('#nombresStr').addClass('is-invalid');
                return false;
            }
            if($('#apellidoPaternoStr').val().trim() == "") {
                Swal.fire({icon: 'warning',title: 'Advertencia!',text: 'Dato obligatorio : Ingrese Apellido Paterno.'});
                $('#apellidoPaternoStr').addClass('is-invalid');
                return false;
            }
            if($('#apellidoMaternoStr').val().trim() == "") {
                Swal.fire({icon: 'warning',title: 'Advertencia!',text: 'Dato obligatorio : Ingrese Apellido Materno.'});
                $('#apellidoMaternoStr').addClass('is-invalid');
                return false;
            }
            
            if($('#telefonoStr').val().trim() == "" && $('#celularStr').val().trim() == "" ) {
                Swal.fire({icon: 'warning',title: 'Advertencia!',text: 'Dato obligatorio : Ingrese nro de Teléfono ó nro de Celular.'});
                $('#telefonoStr').addClass('is-invalid');
                $('#celularStr').addClass('is-invalid');
                return false;
            }
            
            if($('#correoStr').val().trim() == "") {
                Swal.fire({icon: 'warning',title: 'Advertencia!',text: 'Dato obligatorio : Ingrese Correo Electrónico.'});
                $('#correoStr').addClass('is-invalid');
                return false;
            }
    	    
    

/*            if($('#direccionStr').val().trim() == "") {
                Swal.fire({icon: 'warning',title: 'Advertencia!',text: 'Dato obligatorio : Ingrese Dirección'});
                $('#direccionStr').addClass('is-invalid');
                return false;
            }    		    	

            if($('#asuntoStr').val().trim() == "") {
                Swal.fire({icon: 'warning',title: 'Advertencia!',text: 'Dato obligatorio : Ingrese Asunto'});
                $('#asuntoStr').addClass('is-invalid');
                return false;
            }  

            if($('#descripcionStr').val().trim() == "") {
                Swal.fire({icon: 'warning',title: 'Advertencia!',text: 'Dato obligatorio : Ingrese Descripcion'});
                $('#descripcionStr').addClass('is-invalid');
                return false;
            }  */

    }
        
        

    $("#smartwizard").on("leaveStep", function(e, anchorObject, stepNumber, stepDirection) {    	    	    	    	
    	if((stepNumber == 0) && stepDirection == 'forward'){
    		return validacion();
    	}    	    	    	
    });    
    
    
    $("#smartwizard").on("showStep", function(e, anchorObject, stepNumber, stepDirection) {    	    	    	    	
    	if(stepNumber == 1){
    		return validacion();
    	}    	    	    	
    });    
    

    $("#btn2").click(function () {
    	$('#smartwizard').smartWizard("stepState", [0], "disable");
    	$('#smartwizard').smartWizard("stepState", [1], "enable");
    	$('#smartwizard').data('smartWizard')._showStep(1);
    }); 
    
    // https://parzibyte.me/blog
    const MAXIMO_TAMANIO_BYTES = 10000000; // 1MB = 1 millón de bytes

    // Obtener referencia al elemento
    const $miInput = document.querySelector("#doc1Arr");

    $miInput.addEventListener("change", function () {
        // si no hay archivos, regresamos
        if (this.files.length <= 0) return;

        // Validamos el primer archivo únicamente
        const archivo = this.files[0];
        
        var file = document.getElementById('doc1Arr').value;
        var extensiones = file.substring(file.lastIndexOf(".")); 
        
        if (archivo.size > MAXIMO_TAMANIO_BYTES) {
            const tamanioEnMb = MAXIMO_TAMANIO_BYTES / 1000000;
            var msj = 'El tamaño máximo es '+ tamanioEnMb +' MB';
            Swal.fire({icon: 'warning',title: 'Advertencia!',text:  msj});
            // Limpiar
            $miInput.value = "";
        }else if(extensiones != ".pdf"){
            var msj = 'Formato de archivo no valido.';
             Swal.fire({icon: 'error',title: 'Error!',text:  msj});        
            $miInput.value = "";            
        }else {
            // Validación pasada. Envía el formulario o haz lo que tengas que hacer
        }
    })  
    
    



	
    
});



