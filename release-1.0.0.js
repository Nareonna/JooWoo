(function(){
 var choices=[].slice.call(document.querySelectorAll('[data-branch]'));
 if(!choices.length)return;
 var frame=choices[0].closest('.jw-branch');
 choices.forEach(function(b){b.addEventListener('click',function(){
  var pick=b.dataset.branch;frame.dataset.selected=pick;
  choices.forEach(function(c){c.setAttribute('aria-pressed',String(c===b));});
  frame.querySelectorAll('[data-branch-download]').forEach(function(a){a.hidden=a.dataset.branchDownload!==pick;});
 });});
})();
