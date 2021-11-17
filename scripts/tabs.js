$('#p1-button').click(function() {
  $('#p1-content').removeClass('hidden');
  $('#p1-button').addClass('selected');
  $('#p2-button').removeClass('selected');
  $('#p3-button').removeClass('selected');
  $('#p4-button').removeClass('selected');
  $('#p2-content').addClass('hidden');
  $('#p3-content').addClass('hidden');
  $('#p4-content').addClass('hidden');
})

$('#p2-button').click(function() {
  $('#p2-content').removeClass('hidden');
  $('#p2-button').addClass('selected');
  $('#p1-button').removeClass('selected');
  $('#p3-button').removeClass('selected');
  $('#p4-button').removeClass('selected');
  $('#p1-content').addClass('hidden');
  $('#p3-content').addClass('hidden');
  $('#p4-content').addClass('hidden');
})

$('#p3-button').click(function() {
  $('#p3-content').removeClass('hidden');
  $('#p4-button').addClass('selected');
  $('#p2-button').removeClass('selected');
  $('#p1-button').removeClass('selected');
  $('#p4-button').removeClass('selected');
  $('#p2-content').addClass('hidden');
  $('#p1-content').addClass('hidden');
  $('#p4-content').addClass('hidden');
})

$('#p4-button').click(function() {
  $('#p4-content').removeClass('hidden');
  $('#p4-button').addClass('selected');
  $('#p2-button').removeClass('selected');
  $('#p3-button').removeClass('selected');
  $('#p1-button').removeClass('selected');
  $('#p2-content').addClass('hidden');
  $('#p3-content').addClass('hidden');
  $('#p1-content').addClass('hidden');
})
