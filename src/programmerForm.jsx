import { useForm, Controller, useFieldArray } from 'react-hook-form';
import Select from 'react-select';
import { useState } from 'react';
import MenuHam from './menuWraper';
const programmingLanguages = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'csharp', label: 'C#' },
  { value: 'php', label: 'PHP' },
  { value: 'ruby', label: 'Ruby' },
  { value: 'c++', label: 'C++' },
  { value: 'c', label: 'C' },
  { value: 'html', label: 'HTML' },
  { value: 'css', label: 'CSS' },
  { value: 'typeScript', label: 'Typescript' },
  { value: 'go', label: 'Go' },
  { value: 'rust', label: 'Rust' },
  { value: 'kotlin', label: 'Kotlin' },
  { value: 'swift', label: 'Swift' },
  { value: 'dart', label: 'Dart' },
  { value: 'sql', label: 'SQL' },
  { value: 'perl', label: 'Perl' },
  { value: 'assembly', label: 'Assembly' },
  { value: 'bash', label: 'Bash' },
];

const positionOptions = [
  { value: 'frontend', label: 'Frontend Developer' },
  { value: 'backend', label: 'Backend Developer' },
  { value: 'fullstack', label: 'Full Stack Developer' },
  { value: 'mobile', label: 'Mobile App Developer' },
  { value: 'desktop', label: 'Desktop App Developer' },
  { value: 'fullstack', label: 'Full Stack Developer' },
  { value: 'game', label: 'Game Developer' },
  { value: 'cybersecurity', label: 'Cyber Security Developer' },
  { value: 'database', label: 'DataBase  Developer' },
  { value: 'blockchain', label: 'blockChain Developer' },
  { value: 'ui&ux', label: 'UI & UX Designer' },
];

const ProgrammerForm = () => {
  const { register, control, handleSubmit } = useForm();
  const [submitting, setSubmitting] = useState(false);
  
  const { fields: experiences, append: appendExperience } = useFieldArray({
    control,
    name: 'experiences',
  });

  const { fields: projects, append: appendProject } = useFieldArray({
    control,
    name: 'projects',
  });

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      // تبدیل ساختار experiences به فرمت مورد نیاز API
      const formattedExperiences = data.experiences.reduce((acc, exp, index) => ({
        ...acc,
        [index]: {
          name: exp.name,
          year: exp.year,
          description: exp.description
        }
      }), {});
      const formattedData = {
        name: data.firstName,
        last_name: data.lastName,
        about: data.description,
        position: data.position.value,
        experiences: formattedExperiences,
        location: data.location,
        number: parseInt(data.phone),
        email: data.email,
        programmingLanguages: data.skills?.map(skill => skill.value) || [], 
        projects: data.projects.reduce((acc, proj, index) => ({
          ...acc,
          [index]: {
            name: proj.name,
            description: proj.description
          }
        }), {}),
        githubLink: data.github,
        linkedinLink: data.linkedin,
        FaceBookLink: data.facebook
      };

      const response = await fetch('https://67c4a108c4649b9551b42ae0.mockapi.io/cam01/info', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formattedData),
      });

      if (!response.ok) throw new Error('Error in sending the information');
      alert('Information has added successfully!');
    } catch (error) {
      console.error('Error:', error);
      alert(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
   <>
   <MenuHam></MenuHam>
    <form onSubmit={handleSubmit(onSubmit)} className="form-container">
      {/* اطلاعات شخصی */}
      <div className="form-section">
        <h2>Personal Information</h2>
        <div className="form-row">
          <input
            {...register('firstName', { required: true })}
            placeholder="Name"
            className="form-input"
          />
          <input
            {...register('lastName', { required: true })}
            placeholder="Last Name"
            className="form-input"
          />
        </div>

        <div className="form-row">
          <Controller
            name="position"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <Select
                {...field}
                options={positionOptions}
                placeholder="Select Position"
                className="react-select"
              />
            )}
          />
        </div>

        <div className="form-row">
          <input
            {...register('phone', { required: true })}
            placeholder="Phone Number"
            type="tel"
            className="form-input"
          />
          <input
            {...register('location', { required: true })}
            placeholder="Location"
            className="form-input"
          />
        </div>

        <div className="form-row">
          <input
            {...register('email', { required: true })}
            placeholder="Email"
            type="email"
            className="form-input"
          />
          <input
            {...register('github', { required: true })}
            placeholder="GitHub Link"
            type="url"
            className="form-input"
          />
        </div>

        <div className="form-row">
          <input
            {...register('linkedin', { required: true })}
            placeholder="LinkedIn Link"
            type="url"
            className="form-input"
          />
          <input
            {...register('facebook', { required: true })}
            placeholder="Facebook Link"
            type="url"
            className="form-input"
          />
        </div>
      </div>

      {/* توضیحات */}
      <div className="form-section">
        <h2>Description</h2>
        <textarea
          {...register('description', { required: true })}
          placeholder="About yourself..."
          className="form-textarea"
        />
      </div>

      {/* مهارت‌ها */}
      <div className="form-section">
        <h2>Programming Languages</h2>
        <Controller
          name="skills"
          control={control}
          rules={{ required: true }}
          render={({ field }) => (
            <Select
              {...field}
              isMulti
              options={programmingLanguages}
              placeholder="Select programming languages"
              className="react-select"
            />
          )}
        />
      </div>

      {/* سوابق کاری */}
      <div className="form-section">
        <h2>Work Experience</h2>
        {experiences.map((item, index) => (
          <div key={item.id} className="experience-item">
            <input
              {...register(`experiences.${index}.name`, { required: true })}
              placeholder="Experience Name"
              className="form-input"
            />
            <input
              {...register(`experiences.${index}.year`, { required: true })}
              placeholder="Year"
              type="number"
              className="form-input"
            />
            <textarea
              {...register(`experiences.${index}.description`, { required: true })}
              placeholder="Description"
              className="form-textarea"
            />
          </div>
        ))}
        <button
          type="button"
          onClick={() => appendExperience({ name: '', year: '', description: '' })}
          className="add-button"
        >
          Add Experience
        </button>
      </div>

      {/* پروژه‌ها */}
      <div className="form-section">
        <h2>Projects</h2>
        {projects.map((item, index) => (
          <div key={item.id} className="project-item">
            <input
              {...register(`projects.${index}.name`, { required: true })}
              placeholder="Project Name"
              className="form-input"
            />
            <textarea
              {...register(`projects.${index}.description`, { required: true })}
              placeholder="Project Description"
              className="form-textarea"
            />
          </div>
        ))}
        <button
          type="button"
          onClick={() => appendProject({ name: '', description: '' })}
          className="add-button"
        >
          Add Project
        </button>
      </div>

      <button 
        type="submit" 
        className="submit-button" 
        disabled={submitting}
      >
        {submitting ? 'Registering please wait...' : 'Register'}
      </button>
    </form>
   </>
  );
};

// استایل‌ها (همانند قبل)
const styles = `
body{
background-image: url(https://images.unsplash.com/photo-1566738780863-f9608f88f3a9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2378&q=80);
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
}
.form-container {
  max-width: 800px;
  margin: 2rem auto;
  padding: 20px;
}

.form-section {
  margin-bottom: 2rem;
  padding: 1.5rem;
 background-color: rgb(255, 255, 255);
  border-radius: 10px;
  box-shadow: 0 0 0 8px rgba(255, 255, 255, 0.33);
}

.form-row {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}

.form-input {
  flex: 1;
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
}

.form-textarea {
  width: 100%;
  min-height: 100px;
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  resize: vertical;
  font-size: 1rem;
}

.react-select {
  margin-bottom: 1rem;
}

.add-button {
  background:rgba(81, 106, 204, 1);
  color: white;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s;
}

.add-button:hover {
  background:rgba(81, 106, 204, 1);
}

.submit-button {
  background:rgba(81, 106, 204, 1);
  color: white;
  padding: 1rem 2rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1.1rem;
  width: 100%;
  transition: background 0.3s;
}

.submit-button:disabled {
  background: #90caf9;
  cursor: not-allowed;
}

.submit-button:hover:not(:disabled) {
  background: #1976D2;
}

.experience-item,
.project-item {
  margin-bottom: 1rem;
  padding: 1rem;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 6px;
}
`;

const styleSheet = document.createElement('style');
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);

export default ProgrammerForm;