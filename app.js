$('#btnObservacao').on('click', function(){
    if($('#obs').length > 0){
         $('#obs').remove()
        return
    }
    $('form').append('<textarea name="obs" id="obs"></textarea>')
})