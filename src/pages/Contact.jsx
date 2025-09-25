export const Contact = () => {
    const hanldeFormSubmit=(formData)=>{
const formInputData = Object.fromEntries(formData.entries());
// console.log(formInputData);
    }
  return (
    <section className="section-contact">
      <h2 className="container-title">Contact us</h2>
      <div className="contact-wrapper container">
        <form action={hanldeFormSubmit }>
          <input
            type="text"
            className="form-control"
            required
            autoComplete="false"
            placeholder="Enter your name"
            name="username"
          ></input>
          <input
            type="email"
            className="form-control"
            placeholder="Enter your email"
            name="email"
            required
            autoComplete="false"
          ></input>
          <textarea
            className="form-control"
            rows="10"
            placeholder="Enter your message"
            name="message"
            required
            autoComplete="off"
          ></textarea>{" "}
          <button type="submit" value="send">
            Send
          </button>
        </form>
      </div>
    </section>
  );
};
