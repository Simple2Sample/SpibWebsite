import { styled } from "styled-components";

const DividerContainer = styled.div`
height: 32px;
width: 100%;
grid-column: 1 / -1;
grid-row: 3;
align-self: flex-start;
/* Theme colors come from CSS variables in globals.css, which resolve the
   OS preference and the ?dark / ?light override in one place. */
background-color: var(--divider-bg);
background-image: linear-gradient(0deg, var(--divider-fade) 0%, transparent 80%, var(--divider-fade) 100%);
`;

const Divider = () => {
    return (
        <DividerContainer className="divider bg-light" ></DividerContainer>
    );
    }

export default Divider;