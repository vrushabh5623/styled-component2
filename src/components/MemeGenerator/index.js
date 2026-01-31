import {useState} from 'react'
import {
  Heading,
  UrlLabel,
  UrlInput,
  UrlDiv,
  GenerateBtn,
  MainDiv,
  ImageDiv,
  MemeText,
} from './styledComponents'

const fontSizesOptionsList = [
  {optionId: '8', displayText: '8'},
  {optionId: '12', displayText: '12'},
  {optionId: '16', displayText: '16'},
  {optionId: '20', displayText: '20'},
  {optionId: '24', displayText: '24'},
  {optionId: '28', displayText: '28'},
  {optionId: '32', displayText: '32'},
]

const Memegenerator = () => {
  const [imageUrl, setImageUrl] = useState('')
  const [topText, setTopText] = useState('')
  const [bottomText, setBottomText] = useState('')
  const [fontSize, setFontSize] = useState('8')
  const [isGenerated, setIsGenerated] = useState(false)

  const onGenerateMeme = event => {
    event.preventDefault()
    setIsGenerated(true)
  }

  return (
    <MainDiv>
      <form onSubmit={onGenerateMeme}>
        <Heading>Meme Generator</Heading>

        <UrlDiv>
          <UrlLabel htmlFor="imageUrl">Image URL</UrlLabel>
          <UrlInput
            id="imageUrl"
            type="text"
            value={imageUrl}
            onChange={e => setImageUrl(e.target.value)}
          />
        </UrlDiv>

        <UrlDiv>
          <UrlLabel htmlFor="topText">Top Text</UrlLabel>
          <UrlInput
            id="topText"
            type="text"
            value={topText}
            onChange={e => setTopText(e.target.value)}
          />
        </UrlDiv>

        <UrlDiv>
          <UrlLabel htmlFor="bottomText">Bottom Text</UrlLabel>
          <UrlInput
            id="bottomText"
            type="text"
            value={bottomText}
            onChange={e => setBottomText(e.target.value)}
          />
        </UrlDiv>

        <UrlDiv>
          <UrlLabel htmlFor="fontSize">Font Size</UrlLabel>
          <select
            id="fontSize"
            value={fontSize}
            onChange={e => setFontSize(e.target.value)}
          >
            {fontSizesOptionsList.map(eachItem => (
              <option key={eachItem.optionId} value={eachItem.optionId}>
                {eachItem.displayText}
              </option>
            ))}
          </select>
        </UrlDiv>

        <GenerateBtn type="submit" data-testid="meme">
          Generate
        </GenerateBtn>
      </form>

      {isGenerated && (
        <ImageDiv imageUrl={imageUrl}>
          <MemeText fontSize={fontSize}>{topText}</MemeText>
          <MemeText fontSize={fontSize}>{bottomText}</MemeText>
        </ImageDiv>
      )}
    </MainDiv>
  )
}

export default Memegenerator
