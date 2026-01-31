import styled from 'styled-components'

export const Heading = styled.h1`
  color: #35469c;
  font-family: 'Roboto';
`

export const UrlLabel = styled.label`
  color: #7e858e;
  font-family: 'Roboto'; /* FIXED: fonr-family → font-family */
  font-size: 17px;
`

export const UrlInput = styled.input`
  height: 40px;
  width: 300px;
  font-size: 15px;
  margin-top: 9px;
`

export const UrlDiv = styled.div`
  margin-bottom: 20px;
`

export const GenerateBtn = styled.button`
  height: 40px;
  width: 100px;
  background-color: #0b69ff;
  color: #ffffff;
  border: none;
  border-radius: 5px;
  cursor: pointer;
`

export const MainDiv = styled.div`
  display: flex;
  flex-direction: row;
`

/* IMPORTANT: background image must come from props */
export const ImageDiv = styled.div`
  background-image: url(${props => props.imageUrl});
  height: 400px;
  width: 500px;
  margin: 30px;
  background-size: cover;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`

/* IMPORTANT: must be paragraph, not h1 */
export const MemeText = styled.p`
  color: #ffffff;
  font-size: ${props => props.fontSize}px;
  padding: 20px;
  text-align: center;
`
