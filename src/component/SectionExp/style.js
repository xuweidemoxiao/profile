import styled from "styled-components"

export const SectionExpWrapper = styled.div`
    display: grid;
    grid-template-columns: repeat(1, 1fr);
    grid-gap: 20px;

    a {
        
        text-decoration: none;
    }

    ul {
        list-style: disc;
        padding-left: 20px;

        li {
            margin-bottom: 14px;
            font-size: 16px;
        }
    }
`
