import styled from "styled-components"

export const SectionInfoWrapper = styled.div`
    .section-info {
        display: flex;
        justify-content: space-between;
        padding: 30px;
        background-color: #f5f5f5;
        border-radius: 10px;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);

        .icon-links {
            display: grid;
            grid-template-columns: auto 1fr;
            gap: 30px;
            margin-top: 7px;
        }   

        .intro-item {
            margin-top: 20px;
        }

        .right {
            margin-left: 30px;

            img {
                width: 150px;
            }
        }        
    }
`
