
import getButtonStyling from "./getButtonStyleType";






function Button({text, buttonType="button", styleType, onClickHandler}){
 

   return (
    <button  type={buttonType}
    onClick = {onClickHandler}
    className=
    {`px-4 py-2 ${getButtonStyling(styleType)} rounded-md text-white transition-all`}
    >
{text}
  </button > 

  
   );

  

//   function isEvenOrOdd(num){
// return num % 2 == 0 ? "even" : "odd";
//   }
  
  
  
}

export default Button