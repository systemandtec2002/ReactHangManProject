// presentation layer

import Button from "../Button/Button";
import TextInput from "../TextInput/TextInput";

function TextInputForm({handleFormSubmit, handleTextInputChange,inputType,value, setInputType  }) {

  return (
    <>
      <form className="flex items-center" onSubmit={handleFormSubmit}>
        <div className="mr-2 flex-1">
          <TextInput
            label={"Enter a word or phrase "}
            type={inputType}
            value={value}
            onChange={handleTextInputChange}
          />
        </div>

        <div>
          <Button
          styleType="warning"
          text={inputType === "password" ? "show" : "Hide"}
          onClickHandler={() => setInputType(inputType === "password" ? "text" : "password")}
          />
        </div>

        <div>
          <Button text="ok" buttonType="submit" />
        </div>
      </form>
    </>
  );
}

export default TextInputForm;
