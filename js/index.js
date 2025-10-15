var elementSelactor = {
  bookmarkName: document.getElementById("bookmarkName"),
  bookmarkURL: document.getElementById("bookmarkURL"),
  submitBtn: document.getElementById("submitBtn"),
  bookmarkItem: document.getElementById("bookmarkItem"),
};

var bookmarkList=[] ;

if(localStorage.getItem('bookmarkList')){
  bookmarkList=JSON.parse(localStorage.getItem('bookmarkList'))
}else{
  bookmarkList=[];
}

displayBookmark()

function clearData(){
  elementSelactor.bookmarkName.value="";
  elementSelactor.bookmarkURL.value="";

}

elementSelactor.submitBtn.addEventListener("click", function () {
  var bookmark = {
    bookmarkName: elementSelactor.bookmarkName.value,
    bookmarkURL: elementSelactor.bookmarkURL.value,
    index: bookmarkList.length + 1,
  };
  if(checkName()&&checkUrl()){
 bookmarkList.push(bookmark)
  localStorage.setItem('bookmarkList',JSON.stringify(bookmarkList))
  displayBookmark();
  clearData()
  }else{
    
    checkUrl()
  }
 
  
});

function displayBookmark() {
  var box = "";
  for (var i = 0; i < bookmarkList.length; i++) {
    box += `
 <tr>
                <td>${bookmarkList[i].index}</td>
                <td>${bookmarkList[i].bookmarkName}</td>              
                <td>
                  <button class="btn btn-success" data-index="0">
                    <i class="fa-solid fa-eye pe-2"></i><a href="http://${bookmarkList[i].bookmarkURL}" target="_blank" rel="noopener noreferrer"
                     class="text-decoration-none text-white">Visit</a>
                  </button>
                </td>
                <td>
                  <button class="btn btn-danger pe-2"onclick="deleteBookmark(${i})"  data-index="0">
                    <i class="fa-solid fa-trash-can"></i>
                    Delete
                  </button>
                </td>
            </tr>
`;
  }
  elementSelactor.bookmarkItem.innerHTML = box;
}







function checkName(){
  var regex=/^[a-zA-Z][a-zA-Z '.-]*[A-Za-z][^-]$/;
  if(regex.test(elementSelactor.bookmarkName.value)){
    elementSelactor.bookmarkName.nextElementSibling.classList.add('d-none')
    elementSelactor.bookmarkName.classList.remove('is-invalid')
    return true;
  }else{
    elementSelactor.bookmarkName.nextElementSibling.classList.remove('d-none')
    elementSelactor.bookmarkName.classList.add('is-invalid')
    return false;
  }
}
function checkUrl(){
  var regex=/(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9][a-z0-9-]{0,61}[a-z0-9]/;
  if(regex.test(elementSelactor.bookmarkURL.value)){
    elementSelactor.bookmarkURL.nextElementSibling.classList.add('d-none')
    elementSelactor.bookmarkURL.classList.remove('is-invalid')
    return true;
  }else{
    elementSelactor.bookmarkURL.nextElementSibling.classList.remove('d-none')
    elementSelactor.bookmarkURL.classList.add('is-invalid')
    return false;
  }
}

elementSelactor.bookmarkName.addEventListener('input',checkName)
elementSelactor.bookmarkURL.addEventListener('input',checkUrl)

function deleteBookmark(inde){
  bookmarkList.splice(inde,1);
  localStorage.setItem('bookmarkList',JSON.stringify(bookmarkList));
  displayBookmark()
}