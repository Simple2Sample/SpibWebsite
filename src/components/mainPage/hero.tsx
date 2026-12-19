import { styled } from "styled-components";

const StyledHero = styled.div`
grid-column: 1;
grid-row: 2;
align-self: flex-start;
margin-bottom: 32px;
padding-top: 8px;
margin-top: auto;
padding-bottom: 3rem ;
max-width: 600px;
justify-self: flex-end;
`;

const StyledTitle = styled.h1`
font-size: 3rem;
font-weight: 700;
line-height: 1.2;
margin: 0 0 0.5rem;
text-align: center;
`;

const HeroContainer = styled.div`
width: 90%;

@media (min-width: 992px) {
  width: 50%;
  margin-left: auto;
  margin-right: auto;
}
`;

const StyledLead = styled.p`
font-size: 1.25rem;
font-weight: 300;
line-height: 1.5;
margin: 0 0 1.5rem;
`;

const ButtonRow = styled.div`
display: grid;
gap: 0.5rem;

@media (min-width: 576px) {
  display: flex;
  flex-direction: row;
  gap: 0.5rem;
  justify-content: center;
}
`;

const StyledButton = styled.button`
display: inline-block;
font-size: 1.25rem;
font-weight: 400;
line-height: 1.5;
text-align: center;
vertical-align: middle;
user-select: none;
padding: 0.5rem 1.5rem;
margin: 0;
border-radius: 0.5rem;
cursor: pointer;
text-decoration: none;
transition: color 0.15s ease-in-out, background-color 0.15s ease-in-out,
  border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
height: 48px;
width: 200px;
`;

const PrimaryButton = styled(StyledButton)`
color: #fff;
background-color: #0d6efd;
border: 1px solid #0d6efd;
`;

const OutlineButton = styled(StyledButton)`
color: #6c757d;
background-color: transparent;
border: 1px solid #6c757d;
`;

const Hero = () => {


    return(
    <StyledHero style={{ paddingLeft: '1.5rem', paddingRight: '1.5rem', textAlign: 'center' }}>
    <StyledTitle>Spib = Spitfire</StyledTitle>
    <HeroContainer>
      <StyledLead>{`No one truly knows the origin of the nickname "Spib", but it's easier to say.`}</StyledLead>
      <ButtonRow>
        <a href="infiniteSpitfire"><PrimaryButton type="button">I want Spib pics</PrimaryButton>
        </a>
        <a href="https://mlp.fandom.com/wiki/Spitfire" target="_blank"><OutlineButton type="button">Who is Spitfire?</OutlineButton></a>
      </ButtonRow>
    </HeroContainer>
  </StyledHero>
  )
}

export default Hero;