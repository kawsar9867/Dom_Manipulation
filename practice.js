
document.getElementById('Update-btn').addEventListener('click', function updateData (){
  const newText = document.getElementById('textarea');
  const updateIssue = document.getElementById('comment-container')
  const UpdateElement = newText.value;
  const updateInfo = document.createElement('p');
  updateInfo.innerText = UpdateElement;
  updateInfo.classList.add('demo-comment')
  updateIssue.appendChild(updateInfo);
})