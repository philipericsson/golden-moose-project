$('#pd-button').click(function() {
  $('#pd-content').removeClass('hidden');
  $('#surveillance-content').addClass('hidden');
  $('#ecology-content').addClass('hidden');
  $('#google-content').addClass('hidden');
  $('#clinician-content').addClass('hidden');
  $('#flo-content').addClass('hidden');
})

$('#surveillance-button').click(function() {
  $('#pd-content').addClass('hidden');
  $('#surveillance-content').removeClass('hidden');
  $('#ecology-content').addClass('hidden');
  $('#google-content').addClass('hidden');
  $('#clinician-content').addClass('hidden');
  $('#flo-content').addClass('hidden');
})

$('#ecology-button').click(function() {
  $('#pd-content').addClass('hidden');
  $('#surveillance-content').addClass('hidden');
  $('#ecology-content').removeClass('hidden');
  $('#google-content').addClass('hidden');
  $('#clinician-content').addClass('hidden');
  $('#flo-content').addClass('hidden');
})

$('#google-button').click(function() {
  $('#pd-content').addClass('hidden');
  $('#surveillance-content').addClass('hidden');
  $('#ecology-content').addClass('hidden');
  $('#google-content').removeClass('hidden');
  $('#clinician-content').addClass('hidden');
  $('#flo-content').addClass('hidden');
})

$('#clinician-button').click(function() {
  $('#clinician-content').removeClass('hidden');
  $('#flo-content').addClass('hidden');
  $('#pd-content').addClass('hidden');
  $('#surveillance-content').addClass('hidden');
  $('#ecology-content').addClass('hidden');
  $('#google-content').addClass('hidden');
})

$('#flo-button').click(function() {
  $('#clinician-content').addClass('hidden');
  $('#flo-content').removeClass('hidden');
  $('#pd-content').addClass('hidden');
  $('#surveillance-content').addClass('hidden');
  $('#ecology-content').addClass('hidden');
  $('#google-content').addClass('hidden');
})

$('#conference-button').click(function() {
  $('#conference-content').removeClass('hidden');
  $('#media-content').addClass('hidden');
  $('#working-content').addClass('hidden');
})

$('#media-button').click(function() {
  $('#conference-content').addClass('hidden');
  $('#media-content').removeClass('hidden');
  $('#working-content').addClass('hidden');
})

$('#working-button').click(function() {
  $('#conference-content').addClass('hidden');
  $('#media-content').addClass('hidden');
  $('#working-content').removeClass('hidden');
})
