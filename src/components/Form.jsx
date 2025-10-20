const Form = () => {
  return (
    <div className="form">
      <h1>Form in React</h1>
      <form className="form-items" onSubmit={handleSubmit}>
      

        <label htmlFor="comment">Add Comment :</label>
        <textarea
          name="comment"
          placeholder="Add Comment Here ..."
          rows={4}
          cols={40}
        ></textarea> 
        <div>
          <button type="button">Edit</button>
          <button type="submit">Save</button>
        </div>
      </form>
    </div>
  );
};

export default Form;
