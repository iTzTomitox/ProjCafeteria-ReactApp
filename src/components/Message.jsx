import '../assets/css/Message.css';

const Message = ({ title, children, action }) => (
  <section className="message">
    <img src="/logo.png" alt="" width="180" height="180" />
    <h1>{title}</h1>
    <p>{children}</p>
    {action}
  </section>
);

export default Message;
