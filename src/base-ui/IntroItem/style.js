import styled from "styled-components"

export const IntroItemWrapper = styled.div`
    .intro-item {
        padding: 20px;
        background-color: color-mix(in srgb, ${props => props.$color} 20%, white);
        border-radius: 10px;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        border-left: 4px solid ${props => props.$color};

        .title {
            margin-bottom: 15px;
            font-size: 20px;
            font-weight: bold;
            color: ${props => props.$color};

            a {
                color: ${props => props.$color};
            }
        }

        .intro {
            font-size: 16px;
            color: #475569;
            white-space: pre-wrap;
        }
    }
`
