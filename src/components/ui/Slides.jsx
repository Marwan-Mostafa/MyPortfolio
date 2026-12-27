// Stacks every page in the same grid cell, so the area keeps the height of the tallest one
// and the controls below it stay still. Hidden pages cannot be focused or read.
export default function Slides({ pages, page }) {
  return (
    <div className="grid">
      {pages.map((content, index) => (
        <div
          key={index}
          inert={index !== page}
          className={`col-start-1 row-start-1 min-w-0 ${index === page ? 'motion-safe:animate-slide-in' : 'invisible'}`}
        >
          {content}
        </div>
      ))}
    </div>
  )
}
