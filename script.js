function fixError() {
  var errorText = document.getElementById("errorInput").value;
  var output = document.getElementById("output");

  if (errorText === "") {
    output.innerHTML = "❌ Please enter a JavaScript error.";
    return;
  }

  if (errorText.indexOf("not defined") !== -1) {
    output.innerHTML =
      "❌ Reference Error<br><br>" +
      "You are using a variable without declaring it.<br><br>" +
      "✅ Fix:<br>Use <code>let x = 10;</code>";
  }

  else if (errorText.indexOf("Unexpected token") !== -1) {
    output.innerHTML =
      "❌ Syntax Error<br><br>" +
      "There is a mistake in brackets or symbols.<br><br>" +
      "✅ Fix:<br>Check (), {}, [] properly.";
  }

  else if (errorText.indexOf("is not a function") !== -1) {
    output.innerHTML =
      "❌ Type Error<br><br>" +
      "You are calling something that is not a function.<br><br>" +
      "✅ Fix:<br>Check function name and spelling.";
  }

  else {
    output.innerHTML =
      "⚠️ Error detected<br><br>" +
      "This error is not in our database.<br>" +
      "Please check your code carefully.";
  }
}
