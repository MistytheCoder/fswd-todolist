import $ from 'jquery';
import {
  indexTasks,
  postTask,
  deleteTask,
  markComplete,
  markActive
} from "./requests.js";

// Function to load and display all tasks
function loadTasks() {
  indexTasks(
    function(response) {
      // Success: transform tasks into HTML
      var htmlString = response.tasks.map(function(task) {
        // Determine styling based on completed status
        var textClass = task.completed ? 'text-decoration-line-through text-muted' : '';
        var toggleBtnText = task.completed ? 'Mark Active' : 'Mark Complete';
        var toggleBtnClass = task.completed ? 'btn-warning' : 'btn-success';
        
        return "<div class='col-12 mb-2 p-3 border rounded task' data-id='" + task.id + "'>" +
               "  <div class='d-flex justify-content-between align-items-center'>" +
               "    <span class='" + textClass + "'>" + task.content + "</span>" +
               "    <div>" +
               "      <button class='toggle-btn btn btn-sm " + toggleBtnClass + " me-2'>" + toggleBtnText + "</button>" +
               "      <button class='delete-btn btn btn-danger btn-sm'>Delete</button>" +
               "    </div>" +
               "  </div>" +
               "</div>";
      }).join('');
      
      $("#tasks").html(htmlString);
    },
    function(error) {
      console.error('Error loading tasks:', error);
    }
  );
}

// Add task button handler
$('#add-task-btn').click(function() {
  var content = $('#new-task-input').val().trim();
  
  if (content === '') {
    alert('Please enter a task');
    return;
  }
  
  postTask(
    content,
    function(response) {
      console.log('Task created');
      loadTasks(); // Reload list
      $('#new-task-input').val(''); // Clear input
    },
    function(error) {
      console.error('Error creating task:', error);
      alert('Failed to create task');
    }
  );
});

// Delete button handler (event delegation)
$('#tasks').on('click', '.delete-btn', function() {
  var taskId = $(this).closest('.task').data('id');
  
  if (confirm('Delete this task?')) {
    deleteTask(
      taskId,
      function(response) {
        console.log('Task deleted');
        loadTasks(); // Reload list
      },
      function(error) {
        console.error('Error deleting task:', error);
        alert('Failed to delete task');
      }
    );
  }
});

// Toggle complete/active handler (event delegation)
$('#tasks').on('click', '.toggle-btn', function() {
  var taskId = $(this).closest('.task').data('id');
  var buttonText = $(this).text();
  
  if (buttonText === 'Mark Complete') {
    markComplete(
      taskId,
      function(response) {
        console.log('Marked complete');
        loadTasks(); // Reload list
      },
      function(error) {
        console.error('Error marking complete:', error);
      }
    );
  } else {
    markActive(
      taskId,
      function(response) {
        console.log('Marked active');
        loadTasks(); // Reload list
      },
      function(error) {
        console.error('Error marking active:', error);
      }
    );
  }
});

// Load tasks when page loads
loadTasks();