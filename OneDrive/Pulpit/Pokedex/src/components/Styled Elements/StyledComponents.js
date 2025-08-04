import styled, { css } from "styled-components";

export const StyledDiv = styled.div`
  display: flex;

  ${(props) =>
    props.$wrapper &&
    css`
      height: calc(100vh - 100px);
    `}

  ${(props) =>
    props.$header &&
    css`
      width: 100%;
      height: 100px;
      flex: 1;
      top: 0;
      left: 0;
      justify-content: space-between;
      align-items: center;
      padding: 10px;
      border-bottom: solid ${(props) => props.theme.border};
      background-color: ${(props) => props.theme.header};
    `};
  ${(props) =>
    props.$main &&
    css`
      flex-wrap: wrap;
      padding: 20px;
    `}
  ${(props) =>
    props.$pokeBlock &&
    css`
      flex-direction: column;
      justify-content: center;
      align-items: center;
    `}
    ${(props) =>
    props.$pokePage &&
    css`
      border: 1px solid;
      border-radius: 8px;
      padding: 10px;
      gap: 10px;
    `}
    ${(props) =>
    props.$pokeDetails &&
    css`
      display: grid;
      grid-template-columns: repeat(2, 1fr);
    `}
    ${(props) =>
    props.$info &&
    css`
      flex-direction: column;
      justify-content: center;
      align-items: center;
    `}
  ${(props) =>
    props.$headerGap &&
    css`
      gap: 10px;
    `}
  ${(props) =>
    props.$headerSection &&
    css`
      gap: 10px;
      flex-direction: column;
      align-items: flex-end;
    `}

  ${(props) =>
    props.$slider &&
    css`
      ${SliderInput}:checked + ${SliderTrack} {
        background-color: #4f4f4f;
      }

      ${SliderInput}:checked + ${SliderTrack}::before {
        transform: translateX(26px);
      }
    `}
  ${(props) =>
    props.$register &&
    css`
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 10px;
      padding: 10px;
      min-width: 300px;
      heigth: 100vh;
      width: 100%;
    `}
`;
export const StyledP = styled.p`
  margin: 0;
  padding: 0;
  ${(props) =>
    props.$error &&
    css`
      color: #c30000ff;
      font-size: 12px;
      min-height: 14px;
    `}
`;
export const StyledLabel = styled.label`
  ${(props) =>
    props.$slider &&
    css`
      position: relative;
      display: inline-block;
      width: 50px;
      height: 24px;
    `}
  ${(props) =>
    props.$register &&
    css`
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      width: 60%;
      gap: 5px;
    `}
    ${(props) =>
    props.$input &&
    css`
      display: flex;
      flex-direction: column;
      gap: 5px;
      width: 100%;
    `}
    ${(props) =>
    props.$login &&
    css`
      display: flex;
      gap: 10px;
      width: 50%;
      justify-content: center;
      align-items: center;
    `}
`;
export const SliderInput = styled.input`
  opacity: 0;
  width: 0;
  height: 0;
`;
export const SliderTrack = styled.span`
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #808080ff;
  transition: 0.4s;
  border-radius: 24px;

  &::before {
    position: absolute;
    content: "";
    height: 32px;
    width: 32px;
    left: -4px;
    top: -4px;
    bottom: 2px;
    background-color: ${(props) => props.theme.register};
    transition: 0.4s;
    border-radius: 50%;
    background-image: url(${(props) =>
      props.$dark ? "/Solrock.png" : "/luna.png"});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    border-radius: 50%;
  }
`;
export const StyledH1 = styled.h1`
  margin: 0;
  padding: 0;
  font-family: "Special Gothic Expanded One", sans-serif;
  color: #ffd700;
  font-size: 64px;
  text-shadow: 5px 5px 5px rgba(25, 118, 210, 1);
  font-weight: bold;
  letter-spacing: 1px;
  ${(props) =>
    props.$home &&
    css`
      cursor: pointer;
    `}
`;
export const StyledH2 = styled.h2`
  margin: 0;
  padding: 0;
`;
export const StyledH3 = styled.h3`
  margin: 0;
  padding: 0;
`;
export const StyledInput = styled.input`
  ${(props) =>
    props.$register &&
    css`
      border: 1px solid;
      border-radius: 4px;
      background-color: #b1b3b5ff;
      height: 30px;
    `}
`;
export const StyledImg = styled.img`
  heigth: 100px;
  width: 80%;
`;
