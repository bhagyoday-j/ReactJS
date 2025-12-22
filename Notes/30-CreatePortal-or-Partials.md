# createPortal()
-Suppose we have one component inside it one button when we click on that button one modal-box gets open(code of model-box in that component)
-and if we have applied overflow:hidden property to that component that model-box will not completely visible
-so createPortal() help to tansfer that modal-box in another element

Syntax :-
  creatPortal(
    html,
    document.querySelector("#id)
  )

  html -> html which we want to transfer to anoter element
  id   -> element id where we want to transfer this html

e.g
  createPortal(
    <div id="modal">Hello User !</div>,
    document.querySelector("#second")
  )

When we use createPortal :-
-Modals
-Toast notifications
-Dropdown menus
-Tooltips