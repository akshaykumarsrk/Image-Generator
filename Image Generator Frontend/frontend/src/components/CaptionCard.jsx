function CaptionCard({ caption }) {
  return (
    <div className="mt-6 bg-white/30 backdrop-blur-md p-4 rounded-xl shadow-lg">
      <h2 className="text-white font-semibold mb-2">Generated Caption:</h2>
      <p className="text-white">{caption}</p>
    </div>
  );
}

export default CaptionCard;