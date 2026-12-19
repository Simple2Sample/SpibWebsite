import { link } from 'fs';
import styled from 'styled-components';

type CardContainerProps ={

  
}

type CardProps = CardContainerProps &{
  image: string;
  text: string;
  linkToPage: string;
  openInNewTab: boolean;
};
const CardContainer= styled.div<CardContainerProps>`
position: relative;
overflow: hidden;
display: grid;
background-color: #f8f9fa;
grid-template-rows: 3fr 1fr;
grid-template-columns: 1fr 1fr;
height: 384px;
border: 0;
border-radius: 6px;
width: 256px;
margin-bottom: 16px;

    `;
const ImageContainer = styled.div`
grid-column: 1/-1;
grid-row: 1/-1;
height: 100%;
/* Clip the image to the card's rounded top corners so no background
   can peek through as white slivers at the corners. */
overflow: hidden;
border-radius: 6px 6px 0 0;
/* The ::after fade is positioned against this container, so it must
   establish its own positioning context. */
position: relative;
/* Paint the fade above the image so the gradient covers the image's
   rounded corner arcs instead of leaving light slivers behind it. */
isolation: isolate;
&::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 70%; /* Adjust the height as needed */
    background: linear-gradient(to top, rgba(0, 0, 0, 1), transparent); /* Adjust the gradient as needed */
    pointer-events: none; /* Ensure the overlay doesn't interfere with interactions */
    z-index: 1;
  }
`;

const StyledImg = styled.img`
display: block;
height: 100%;
object-fit:cover;
`;

const StyledText = styled.h3`
z-index: 1;
color: white;
align-content: center;
text-align: center;
grid-column: 1/-1;
grid-row: 2;
margin-bottom: 0;


`;


const CardComponent: React.FC<CardProps> = (props) => {

  return (
    <a target={props.openInNewTab ? "_blank" : ''} href={props.linkToPage}>
   <CardContainer>
   <ImageContainer> <StyledImg width="100%" height="225" src={props.image} role="img" aria-label="Placeholder: Thumbnail" ></StyledImg>
   </ImageContainer>
      <StyledText>{props.text}</StyledText>
       
  

    </CardContainer>
 </a>
  );
}

export default CardComponent;