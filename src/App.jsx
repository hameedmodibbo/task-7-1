import styled from "styled-components";
import laptop from "./assets/laptop.png";

// Container
const Wrapper = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f5f5f5;
`;

// Card
const Card = styled.div`
  width: 320px;
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

// Image
const Image = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

// Content
const Content = styled.div`
  padding: 15px;
`;

// Title
const Title = styled.h2`
  font-size: 20px;
  margin-bottom: 10px;
  color: #222; 
  font-weight: 600; 
`;

// Description
const Description = styled.p`
  font-size: 14px;
  color: #555;
  margin-bottom: 12px;
  line-height: 1.5;
`;

// Price
const Price = styled.p`
  color: #0076ce;
  font-weight: bold;
  margin-bottom: 15px;
  font-size: 16px;
`;

// Button
const Button = styled.button`
  width: 100%;
  padding: 10px;
  background: #0076ce;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background: #005fa3;
  }
`;

function App() {
  return (
    <Wrapper>
      <Card>
        <Image src={laptop} alt="Dell Laptop" />
        <Content>
          <Title>Dell XPS 13 Laptop</Title>
          <Description>
            The Dell XPS 13 is a sleek and powerful ultrabook designed for performance and portability. 
            It features an Intel Core i7 processor, 16GB RAM, and a fast 512GB SSD, making it perfect 
            for developers, designers, and everyday productivity tasks.
          </Description>
          <Price>$1,299</Price>
          <Button>Add to Cart</Button>
        </Content>
      </Card>
    </Wrapper>
  );
}

export default App;