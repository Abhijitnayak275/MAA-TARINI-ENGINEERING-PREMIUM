interface ProjectGalleryProps {
  images: string[];
  title?: string;
}

const ProjectGallery = ({
  images,
  title = "Project Gallery",
}: ProjectGalleryProps) => {
  return (
    <section className="project-extra-gallery">
      <div className="container">
        <h2>{title}</h2>

        <div className="project-extra-grid">
          {images.map((image, index) => (
            <div className="project-extra-image" key={`${image}-${index}`}>
              <img src={image} alt={`${title} ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectGallery;