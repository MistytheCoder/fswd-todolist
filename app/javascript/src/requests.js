import $ from 'jquery';

// Set CSRF token once
$.ajaxSetup({
  headers: {
    'X-CSRF-Token': $('meta[name="csrf-token"]').attr('content')
  }
});

var indexTasks = function () {
  $.ajax({
    type: 'GET',
    url: '/tasks?api_key=1',
    success: function (response) {
      console.log(response);
    },
    error: function (request, errorMsg) {
      console.log(request, errorMsg);
    }
  });
};

indexTasks();

var postTask = function (content) {
  $.ajax({
    type: 'POST',
    url: '/tasks?api_key=1',
    data: {
      task: {
        content: content
      }
    },
    success: function (response) {
      console.log(response);
    },
    error: function (request, errorMsg) {
      console.log(request, errorMsg);
    }
  });
};

postTask('this is some task...');
