export default function GoogleMap() {
  return (
    <div className="rounded-xl overflow-hidden border border-gray-200">
      <iframe
        title="E.S.D. Home Renovations Service Area - Southeast Michigan"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d376049.1188882!2d-83.4!3d42.35!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8824ca0110cb1d75%3A0x5776864e35b9c4d2!2sDetroit%2C%20MI!5e0!3m2!1sen!2sus!4v1"
        width="100%"
        height="300"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
