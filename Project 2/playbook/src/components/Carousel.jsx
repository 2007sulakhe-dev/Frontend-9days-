import Carousel from 'react-bootstrap/Carousel';
import 'bootstrap/dist/css/bootstrap.min.css';

function HomeCarousel() {
  return (
    <Carousel>
      <Carousel.Item>
        <img
          className="d-block w-100"
          style={{ height: "60vh", objectFit: "cover", marginTop: "10px" }}
          src="https://img.playbook.com/4VV-pEIEc6w4lxJOT22GU4fO312oMTrwzSAHZylGXzI/Z3M6Ly9wbGF5Ym9v/ay1hc3NldHMtcHVi/bGljLzM3MzAyMTJl/LTQwODgtNDc3YS05/Y2EzLWRjOTc4ZjYz/Njg3NA"
          alt="First slide"
        />
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          style={{ height: "60vh", objectFit: "cover", marginTop: "10px" }}
          src="https://img.playbook.com/W0jnI0uWvzY7l5NQBLNxThi8hg5mhJZXunLk50KmjGg/Z3M6Ly9wbGF5Ym9v/ay1hc3NldHMtcHVi/bGljLzYwMjU2MjA2/LTg3ZjktNGFlYi1i/Y2IxLTlhMzk1OGE4/NDZjNA"
          alt="Second slide"
        />
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          style={{ height: "60vh", objectFit: "cover", marginTop: "10px" }}
          src="https://img.playbook.com/BcSRCcH1BT1G7mxjaEOp28-YuAjkK35Bim5LN-ruOyY/Z3M6Ly9wbGF5Ym9v/ay1hc3NldHMtcHVi/bGljL2YwNmM1ZGQx/LTNhNzgtNDU1NC05/MTdkLTQ1MjlmOTRj/ZmRhOA"
          alt="Third slide"
        />
      </Carousel.Item>
    </Carousel>
  );
}

export default HomeCarousel;
