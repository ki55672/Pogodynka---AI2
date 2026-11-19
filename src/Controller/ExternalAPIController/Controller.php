<?php

namespace App\Controller\ExternalAPIController;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class Controller extends AbstractController
{
    #[Route('/external/a/p/i/controller/', name: 'app_external_a_p_i_controller_')]
    public function index(): Response
    {
        return $this->render('external_api_controller//index.html.twig', [
            'controller_name' => 'Controller',
        ]);
    }
}
