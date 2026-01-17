const Options = ({ options, currentIndexNumber, answers, setAnswers }) => {
  return (
    <ul className="options">
      {options.map((option, index) => (
        <li key={index}
        className={`option ${answers[currentIndexNumber] === option ? "selected" : ""}`}>
          <label>
            <input
              type="radio"
              name={`option-${currentIndexNumber}`}
              value={option}
              checked={answers[currentIndexNumber] === option}
              onChange={() =>
                setAnswers({ ...answers, [currentIndexNumber]: option })
              }
            />
            {option}
          </label>
        </li>
      ))}
    </ul>
  );
};

export default Options;