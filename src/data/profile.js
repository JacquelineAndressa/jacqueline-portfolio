import profilePhoto from "../assets/images/profile.jpg";

export const profile = {
  name: "Jacqueline Roignant",
  role: "Front-End Developer",
  github: "https://github.com/JacquelineAndressa",
  linkedin: "https://www.linkedin.com/in/jacqueline-moura/",
  email: "jacqueline.andressa@hotmail.com",
  phone: "+33 6 67 58 40 97",
  // Caminho RELATIVO dentro de public/ (sem barra "/" no início).
  // Passo a passo: 1) coloque o PDF em public/cv/ 2) preencha aqui, ex:
  // cvUrl: "cv/jacqueline-roignant-cv.pdf"
  // O botão "View CV" no Hero só aparece quando este campo não é null.
  // O CV abre numa nova aba (PDF renderizado pelo próprio navegador);
  // o usuário decide se baixa a partir de lá, sem download forçado.
  cvUrl: "cv/jacqueline-roignant-cv.pdf",
  photo: profilePhoto,
};
